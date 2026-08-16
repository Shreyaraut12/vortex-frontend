'use client'
import { useState } from 'react'

export function ExplanationCheck({ question, options, hint, onCorrect }) {
  const [resolved, setResolved] = useState(false)
  const [showHint, setShowHint] = useState(false)

  const handleSelect = (option) => {
    if (option.correct) {
      setResolved(true)
      setShowHint(false)
      onCorrect()
    } else {
      setShowHint(true)
    }
  }

  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 flex flex-col gap-4">
      <h3 className="text-xs text-gray-500 uppercase tracking-wider">{question}</h3>

      <div className="flex flex-col gap-2">
        {options.map((option) => {
          const isCorrectResolved = resolved && option.correct
          return (
            <button
              key={option.id}
              onClick={() => !resolved && handleSelect(option)}
              disabled={resolved}
              className={`text-left px-4 py-3 rounded-lg text-sm transition-colors ${
                isCorrectResolved
                  ? 'border border-green-500/30 bg-green-500/10 text-green-300'
                  : 'border border-white/10 bg-white/5 text-gray-200 hover:border-white/20'
              }`}
            >
              {option.text}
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
