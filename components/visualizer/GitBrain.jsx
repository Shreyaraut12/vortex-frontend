'use client'

export function GitBrain({
  repositoryStatus = 'Initialized',
  branch = 'main',
  head,
  workingCount,
  stagedCount,
  commits,
  suggestedCommand,
  layout = 'grid',
}) {
  if (layout === 'grid') {
    const stats = [
      { label: 'Working Directory', value: workingCount },
      { label: 'Staged', value: stagedCount },
      { label: 'Commits', value: commits },
      { label: 'HEAD', value: head ?? 'None' },
    ]

    return (
      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-base">🧠</span>
          <h3 className="text-sm font-semibold text-indigo-300">Git Brain</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-white/10 bg-white/5 px-3 py-3">
              <p className="text-lg font-bold text-white mb-0.5">{stat.value}</p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-gray-500">Suggested next command:</span>
          <span className="font-mono text-indigo-300 bg-indigo-400/10 border border-indigo-400/20 px-2 py-1 rounded-md">
            {suggestedCommand}
          </span>
        </div>
      </div>
    )
  }

  const rows = [
    { label: 'Repository', value: repositoryStatus },
    { label: 'Current Branch', value: branch },
    { label: 'HEAD', value: head ?? '--' },
    { label: 'Working Files', value: workingCount },
    { label: 'Staged Files', value: stagedCount },
    { label: 'Commits', value: commits },
  ]

  return (
    <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 flex flex-col">
      <div className="flex items-center gap-2 mb-5">
        <span className="text-base">🧠</span>
        <h3 className="text-sm font-semibold text-indigo-300">Git State</h3>
      </div>

      <div className="flex flex-col divide-y divide-white/5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between py-2.5">
            <span className="text-xs text-gray-500">{row.label}</span>
            <span className="text-sm font-mono text-gray-200">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-white/10">
        <p className="text-[11px] text-gray-500 uppercase tracking-wide mb-1.5">Suggested Next Command</p>
        <span className="block font-mono text-xs text-indigo-300 bg-indigo-400/10 border border-indigo-400/20 px-2.5 py-1.5 rounded-md">
          {suggestedCommand}
        </span>
      </div>
    </div>
  )
}
