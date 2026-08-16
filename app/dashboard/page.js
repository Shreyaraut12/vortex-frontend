'use client'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AppShell } from '@/components/shell/AppShell'
import { useAuth } from '@/hooks/useAuth'
import { useRepos } from '@/hooks/useRepos'
import { levelFromXP } from '@/utils/xp'
import { BADGE_LABELS } from '@/constants/badges'
import { getNextMission } from '@/constants/curriculum'

export default function Dashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const { repos } = useRepos()

  const xp = user?.totalXP ?? 0
  const streak = user?.streak ?? 0
  const badges = user?.badges ?? []
  const level = levelFromXP(xp)
  const nextMission = getNextMission(user?.completedMissions ?? [])

  const activity = [
    ...[...badges]
      .reverse()
      .slice(0, 3)
      .map((code) => {
        const badge = BADGE_LABELS[code]
        return badge
          ? { icon: badge.icon, label: `Earned the "${badge.label}" badge` }
          : { icon: '✅', label: code }
      }),
    ...(user?.lastCommitDate
      ? [
          {
            icon: '📝',
            label: `Last commit on ${new Date(user.lastCommitDate).toLocaleDateString()}`,
          },
        ]
      : []),
  ]

  return (
    <ProtectedRoute redirectTo="/login">
      <div
        className="min-h-screen text-white flex flex-col"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a',
        }}
      >
        <AppShell />

        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 flex flex-col gap-8 w-full">
          {/* Hero */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-1">
              Welcome back{user?.username ? `, ${user.username}` : ''}
            </h1>
            <p className="text-gray-400 text-sm">Here&apos;s where you left off.</p>
          </div>

          {/* Continue Learning */}
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 p-6 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="text-[11px] text-indigo-400 font-mono uppercase tracking-wide mb-1.5">
                Continue Learning
              </p>
              {nextMission ? (
                <>
                  <h2 className="text-lg font-semibold mb-1">
                    Mission {nextMission.number} — {nextMission.title}
                  </h2>
                  <p className="text-sm text-gray-400">{nextMission.description}</p>
                </>
              ) : (
                <>
                  <h2 className="text-lg font-semibold mb-1">All missions complete</h2>
                  <p className="text-sm text-gray-400">
                    You&apos;ve completed every mission we&apos;ve built so far — more are on the way.
                  </p>
                </>
              )}
            </div>
            <button
              onClick={() => router.push(nextMission ? nextMission.route : '/learn/beginner/missions')}
              className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
            >
              {nextMission ? 'Continue →' : 'View Missions →'}
            </button>
          </div>

          {/* Progress */}
          <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-5 py-3 flex flex-wrap items-center gap-x-8 gap-y-2">
            {[
              { label: 'Level', value: level },
              { label: 'XP', value: xp },
              { label: 'Badges', value: badges.length },
              { label: 'Streak', value: `${streak} day${streak === 1 ? '' : 's'}` },
            ].map((s) => (
              <div key={s.label} className="flex items-baseline gap-1.5">
                <span className="text-sm font-mono text-gray-200 tabular-nums">{s.value}</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-wide">{s.label}</span>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <button
              onClick={() => router.push(nextMission ? nextMission.route : '/learn/beginner/missions')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Continue learning
            </button>
            <span className="text-white/10" aria-hidden>
              |
            </span>
            <button
              onClick={() => router.push('/workspaces')}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Open workspaces
            </button>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Recent Activity</h3>
            {activity.length === 0 ? (
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-4 text-sm text-gray-500">
                No activity yet — make your first commit to start your streak.
              </div>
            ) : (
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 divide-y divide-white/5">
                {activity.map((a, i) => (
                  <div key={i} className="px-4 py-3 flex items-center gap-3 text-sm text-gray-300">
                    <span aria-hidden>{a.icon}</span>
                    <span>{a.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Workspaces preview */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs text-gray-500 uppercase tracking-wider">Workspaces</h3>
              <a
                href="/workspaces"
                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
              >
                View all →
              </a>
            </div>

            {repos.length === 0 ? (
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-10 text-center text-sm text-gray-500">
                No workspaces yet — create one to start committing real Git objects.
              </div>
            ) : (
              <div className="grid gap-3">
                {repos.slice(0, 3).map((repo) => (
                  <div
                    key={repo._id}
                    onClick={() => router.push(`/repos/${repo._id}`)}
                    className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 hover:border-indigo-400/40 hover:bg-indigo-500/10 transition-colors p-5 cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-white truncate">{repo.name}</h4>
                      {repo.description && (
                        <p className="text-gray-500 text-xs mt-1 truncate">{repo.description}</p>
                      )}
                    </div>
                    <span className="text-xs text-gray-500 shrink-0">
                      {repo.visibility ? 'Public' : 'Private'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
