'use client'
import { useEffect, useRef, useState } from 'react'

export function Terminal({ onCommand, welcomeMessage = 'Type a command to get started.' }) {
  const [lines, setLines] = useState([{ type: 'output', text: welcomeMessage }])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIndex, setHistIndex] = useState(null)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines])

  const submitCommand = async () => {
    const cmd = input
    if (cmd.trim() === '') {
      setInput('')
      return
    }

    const result = await onCommand(cmd)
    setLines((prev) => [
      ...prev,
      { type: 'input', text: cmd },
      ...(result?.lines ?? []).map((text) => ({ type: 'output', text })),
    ])
    setCmdHistory((h) => [...h, cmd])
    setHistIndex(null)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submitCommand()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const newIndex = histIndex === null ? cmdHistory.length - 1 : Math.max(0, histIndex - 1)
      setHistIndex(newIndex)
      setInput(cmdHistory[newIndex])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIndex === null) return
      const newIndex = histIndex + 1
      if (newIndex >= cmdHistory.length) {
        setHistIndex(null)
        setInput('')
      } else {
        setHistIndex(newIndex)
        setInput(cmdHistory[newIndex])
      }
    }
  }

  return (
    <div
      className="shrink-0 rounded-xl border border-white/10 bg-[#0d0d0d] overflow-hidden flex flex-col shadow-[0_0_0_1px_rgba(0,0,0,0.4)_inset]"
      style={{ height: '220px' }}
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10 bg-white/[0.03] shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
        <span className="ml-2 text-[11px] text-gray-500 font-mono">user@vortex: ~/project</span>
      </div>
      <div ref={bodyRef} className="flex-1 min-h-0 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed space-y-1">
        {lines.map((line, i) => (
          <div key={i} className={line.type === 'input' ? 'text-white' : 'text-green-400/90'}>
            {line.type === 'input' ? (
              <>
                <span className="text-indigo-300">user@vortex:~$</span> {line.text}
              </>
            ) : (
              line.text || ' '
            )}
          </div>
        ))}
        <div className="flex items-center text-white">
          <span className="text-indigo-300 mr-2 shrink-0">user@vortex:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-white font-mono caret-indigo-300"
            spellCheck={false}
            autoComplete="off"
            autoFocus
          />
        </div>
      </div>
    </div>
  )
}
