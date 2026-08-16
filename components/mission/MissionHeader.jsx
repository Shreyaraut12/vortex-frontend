'use client'

export function MissionHeader({ number, title, track, estimatedTime, progress }) {
  return (
    <div className="flex items-center gap-4">
      <div className="text-right leading-tight">
        <p className="text-[10px] text-indigo-400 font-mono">Mission {number}</p>
        <p className="text-sm font-semibold whitespace-nowrap">{title}</p>
      </div>

      <div className="hidden md:flex items-center gap-3 text-[11px] text-gray-500 border-l border-white/10 pl-4">
        <span className="flex items-center gap-1 whitespace-nowrap">
          <span aria-hidden>🧭</span> {track}
        </span>
        <span className="flex items-center gap-1 whitespace-nowrap">
          <span aria-hidden>⏱</span> {estimatedTime}
        </span>
      </div>

      <div className="w-24 md:w-28 h-1.5 rounded-full bg-white/5 overflow-hidden shrink-0">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-[11px] text-gray-500 font-mono w-8 shrink-0">{progress}%</span>
    </div>
  )
}
