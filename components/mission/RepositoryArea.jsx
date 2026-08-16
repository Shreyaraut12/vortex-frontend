'use client'

export function RepositoryArea({ commits, commitList = [] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
        <span aria-hidden>🗄️</span> Repository
      </h3>
      <p className="text-xs text-gray-600 italic">
        {commits > 0 ? `${commits} commit${commits === 1 ? '' : 's'}` : '(empty) — nothing committed yet.'}
      </p>

      {commitList.length > 0 && (
        <div className="flex flex-col gap-2">
          {[...commitList].reverse().map((commit) => (
            <div
              key={commit.hash}
              className="flex justify-between items-start bg-white/3 border border-white/5 p-3 rounded-lg"
            >
              <p className="text-sm font-medium text-white truncate min-w-0">{commit.message}</p>
              <div className="text-right shrink-0 pl-3">
                <p className="text-xs font-mono text-indigo-400">{commit.hash.slice(0, 7)}</p>
                {commit.parentHash ? (
                  <p className="text-[11px] text-gray-600 mt-0.5">parent: {commit.parentHash.slice(0, 7)}</p>
                ) : (
                  <p className="text-[11px] text-green-500/70 mt-0.5">initial commit</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
