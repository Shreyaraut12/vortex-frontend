'use client'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AppShell } from '@/components/shell/AppShell'
import { useAuth } from '@/hooks/useAuth'
import { levelFromXP } from '@/utils/xp'
import { BADGE_LABELS } from '@/constants/badges'

export default function Profile() {
  const router = useRouter()
  const { user, logout } = useAuth()

  const xp = user?.totalXP ?? 0
  const streak = user?.streak ?? 0
  const badges = user?.badges ?? []
  const level = levelFromXP(xp)
  const initial = (user?.username?.[0] ?? '?').toUpperCase()

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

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

        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10 flex flex-col gap-8 w-full">
          {/* Identity */}
          <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6 flex items-center gap-4 flex-wrap">
            <div className="w-14 h-14 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-xl font-semibold text-indigo-300 shrink-0">
              {initial}
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight truncate">
                {user?.username ?? 'Loading…'}
              </h1>
              <p className="text-sm text-gray-400">
                Level {level} · {xp} XP · {badges.length} badge{badges.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Stats</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Level', value: level },
                { label: 'XP', value: xp },
                { label: 'Badges', value: badges.length },
                { label: 'Streak', value: `${streak} day${streak === 1 ? '' : 's'}` },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-4">
                  <p className="text-2xl font-bold mb-0.5 tabular-nums">{s.value}</p>
                  <p className="text-[11px] text-gray-500 uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Badges */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Badges</h3>
            {badges.length === 0 ? (
              <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-10 text-center text-sm text-gray-500">
                No badges yet — complete a mission to earn your first one.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {badges.map((code, i) => {
                  const badge = BADGE_LABELS[code] ?? { icon: '✅', label: code }
                  return (
                    <div
                      key={`${code}-${i}`}
                      className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-4 flex items-center gap-3"
                    >
                      <span className="text-xl shrink-0" aria-hidden>
                        {badge.icon}
                      </span>
                      <span className="text-sm text-gray-300 truncate">{badge.label}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Activity */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Activity</h3>
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-4 text-sm text-gray-300">
              {user?.lastCommitDate
                ? `Last commit on ${new Date(user.lastCommitDate).toLocaleDateString()}`
                : 'No commits yet — make your first commit to start your streak.'}
            </div>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-wider mb-3">Account</h3>
            <button
              onClick={handleLogout}
              className="border border-indigo-500/20 hover:border-indigo-400/40 bg-indigo-500/5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors text-gray-300"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
