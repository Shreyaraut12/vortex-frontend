'use client'
import { useState } from 'react'

export function ProjectHistoryTimeline({ days, atRiskIndex }) {
  const [view, setView] = useState('without')

  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h3 className="text-xs text-gray-500 uppercase tracking-wider">Repository — Project History</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setView('without')}
            className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
              view === 'without'
                ? 'bg-indigo-500/10 border border-indigo-400/20 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Without Git
          </button>
          <button
            onClick={() => setView('with')}
            className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
              view === 'with'
                ? 'bg-indigo-500/10 border border-indigo-400/20 text-white'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            With Git
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {days.map((day, i) => {
          const isAtRisk = i === atRiskIndex
          const lost = isAtRisk && view === 'without'
          const safe = isAtRisk && view === 'with'

          return (
            <div
              key={day.label}
              className={`flex-1 min-w-[9rem] rounded-lg border px-3 py-3 ${
                safe ? 'border-green-500/30 bg-green-500/10' : 'border-white/10 bg-white/5'
              }`}
            >
              <p className={`text-sm font-medium ${lost ? 'text-gray-600 line-through' : 'text-gray-200'}`}>
                {day.label}
              </p>
              <p className={`text-xs mt-0.5 ${lost ? 'text-gray-700' : 'text-gray-500'}`}>{day.detail}</p>
              <p className="text-[10px] text-gray-600 uppercase tracking-wide mt-2">Snapshot</p>
              {isAtRisk && (
                <p className={`text-[11px] mt-1 ${lost ? 'text-red-400/80' : 'text-green-400'}`}>
                  {lost ? 'Deleted — no copy exists' : 'Recoverable'}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
