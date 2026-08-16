'use client'
import { useState } from 'react'

export function CommitCheck({ commits, correctHash, hint, onCorrect }) {
  const [resolved, setResolved] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const handleSelect = (commit) => {
    if (commit.hash === correctHash) {
      setResolved(true)
      setShowHint(false)
      onCorrect()
    } else {
      setShowHint(true)
    }
  }

  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 flex flex-col gap-4">
      <h3 className="text-xs text-gray-500 uppercase tracking-wider">Which commit introduced the bug?</h3>

      <div className="flex flex-col gap-2">
        {[...commits].reverse().map((commit) => {
          const isCorrectResolved = resolved && commit.hash === correctHash
          return (
            <button
              key={commit.hash}
              onClick={() => !resolved && handleSelect(commit)}
              disabled={resolved}
              className={`flex items-center justify-between gap-3 text-left px-4 py-3 rounded-lg text-sm transition-colors ${
                isCorrectResolved
                  ? 'border border-green-500/30 bg-green-500/10 text-green-300'
                  : 'border border-white/10 bg-white/5 text-gray-200 hover:border-white/20'
              }`}
            >
              <span className="truncate">{commit.message}</span>
              <span className="text-xs font-mono text-indigo-400 shrink-0">{commit.hash.slice(0, 7)}</span>
            </button>
          )
        })}
      </div>

      {showHint && !resolved && (
        <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-2.5 rounded-lg">
          {hint}
        </p>
      )}
    </div>
  )
}
