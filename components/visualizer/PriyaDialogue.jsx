'use client'

const Avatar = ({ size }) => (
  <div
    className={`${size} rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-semibold text-white shrink-0 ring-1 ring-white/10`}
  >
    <span className={size === 'w-9 h-9' ? 'text-[11px]' : 'text-xs'}>PS</span>
  </div>
)

export function PriyaDialogue({ title, lines, action, compact = false }) {
  if (compact) {
    return (
      <div className="rounded-xl border border-indigo-500/30 bg-[#12121c] px-5 py-3.5 flex items-center gap-4">
        <Avatar size="w-9 h-9" />

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2">
            <p className="text-sm font-semibold text-white shrink-0">Priya Sharma</p>
            {title && <p className="text-[11px] text-gray-500 truncate">{title}</p>}
          </div>
          {lines.map((line, i) => (
            <p key={i} className="text-xs text-gray-300 leading-snug truncate">
              {line}
            </p>
          ))}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-indigo-500/30 bg-[#12121c] p-5">
      <div className="flex items-start gap-3 mb-4">
        <Avatar size="w-10 h-10" />
        <div className="min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <p className="text-sm font-semibold text-white">Priya Sharma</p>
            {title && <p className="text-[11px] text-gray-500">{title}</p>}
          </div>
          <p className="text-xs text-indigo-300/80 mt-0.5">Senior Software Engineer · TechStart</p>
        </div>
      </div>

      <div className="space-y-2 pl-[52px]">
        {lines.map((line, i) => (
          <p key={i} className="text-gray-300 text-sm leading-relaxed">
            {line}
          </p>
        ))}
      </div>

      {action && <div className="flex justify-end mt-5">{action}</div>}
    </div>
  )
}
