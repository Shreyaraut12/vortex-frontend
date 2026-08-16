'use client'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AppShell } from '@/components/shell/AppShell'
import { useAuth } from '@/hooks/useAuth'
import { BEGINNER_MISSIONS } from '@/constants/curriculum'

export default function BeginnerMissions() {
  const router = useRouter()
  const { user } = useAuth()
  const completedMissions = user?.completedMissions ?? []

  return (
    <ProtectedRoute redirectTo="/register">
      <div
        className="min-h-screen text-white flex flex-col"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a',
        }}
      >
        <AppShell />

        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-10 flex flex-col gap-6 w-full">
          <a
            href="/learn"
            className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm"
          >
            ← Learn
          </a>

          <div>
            <p className="text-[11px] text-indigo-400 font-mono uppercase tracking-wide mb-1.5">
              Git Foundations
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-1">Beginner Missions</h1>
            <p className="text-gray-400 text-sm">
              You progress by solving increasingly realistic software engineering problems.
            </p>
          </div>

          <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 divide-y divide-white/5">
            {BEGINNER_MISSIONS.map((mission) => {
              const unlocked = !mission.requires || completedMissions.includes(mission.requires)
              const available = Boolean(mission.route) && unlocked
              const completed = completedMissions.includes(mission.id)
              return (
                <div
                  key={mission.id}
                  onClick={() => available && router.push(mission.route)}
                  className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors ${
                    available ? 'cursor-pointer hover:bg-white/[0.03]' : 'opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="text-xs font-mono text-gray-600 w-6 shrink-0">
                      {String(mission.number).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white truncate">{mission.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5 truncate">{mission.description}</p>
                    </div>
                  </div>

                  {completed ? (
                    <span className="text-xs bg-indigo-500/10 border border-indigo-400/20 px-2.5 py-1 rounded-full text-indigo-300 shrink-0">
                      Completed
                    </span>
                  ) : available ? (
                    <span className="text-indigo-400 text-sm shrink-0" aria-hidden>
                      →
                    </span>
                  ) : (
                    <span className="text-xs bg-white/8 border border-white/10 px-2.5 py-1 rounded-full text-gray-500 shrink-0">
                      Coming soon
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
