'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { MissionHeader } from '@/components/mission/MissionHeader'
import { StoryCard } from '@/components/mission/StoryCard'
import { GitWorkspace } from '@/components/mission/GitWorkspace'
import { GitBrain } from '@/components/visualizer/GitBrain'
import { Terminal } from '@/components/visualizer/Terminal'
import { useStagingSimulator } from '@/hooks/useStagingSimulator'
import { useAuth } from '@/hooks/useAuth'
import { completeMission } from '@/lib/api/mission'
import { MISSION_3 } from '@/constants/missionData'
import { getNextMission, isBeginnerTrackComplete } from '@/constants/curriculum'

export default function BeginnerMission() {
  const router = useRouter()
  const { user, refreshUser } = useAuth()
  const [started, setStarted] = useState(false)
  const reportedRef = useRef(false)

  const { workingDirectory, staged, commits, head, hasStagedOnce, suggestedCommand, runCommand } =
    useStagingSimulator({ initialFiles: MISSION_3.files })

  const totalFiles = MISSION_3.files.length
  const progress = totalFiles === 0 ? 0 : Math.round((staged.length / totalFiles) * 100)
  const missionComplete = totalFiles > 0 && staged.length === totalFiles
  const lastStaged = staged[staged.length - 1]

  // Derived locally (not waiting on refreshUser) so the Continue button is
  // correct the instant this mission completes, consistent with the mission's
  // own local-first completion state. Passing this mission's own id lets
  // getNextMission() treat it (and everything before it) as done even if the
  // persistence call to the server hasn't resolved yet.
  const nextMission = getNextMission(user?.completedMissions ?? [], MISSION_3.id)
  const trackComplete = isBeginnerTrackComplete(user?.completedMissions ?? [], MISSION_3.id)

  useEffect(() => {
    if (!missionComplete || reportedRef.current) return
    reportedRef.current = true
    completeMission(MISSION_3.id)
      .then((result) => {
        if (result.ok) refreshUser()
      })
      .catch(() => {})
  }, [missionComplete, refreshUser])

  const phase = !started
    ? 'intro'
    : missionComplete
      ? 'complete'
      : hasStagedOnce
        ? 'explained'
        : 'experimenting'

  const storyLines =
    phase === 'intro'
      ? MISSION_3.story.intro
      : phase === 'complete'
        ? MISSION_3.story.complete
        : phase === 'explained'
          ? MISSION_3.story.explained(lastStaged)
          : MISSION_3.story.experimenting

  const storyAction =
    phase === 'intro' ? (
      <button
        onClick={() => setStarted(true)}
        className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
      >
        Start Experiment
      </button>
    ) : phase === 'complete' ? (
      <button
        onClick={() => router.push(nextMission ? nextMission.route : '/dashboard')}
        className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
      >
        {nextMission
          ? `Continue to Mission ${nextMission.number} →`
          : trackComplete
            ? 'Beginner Track Complete — Dashboard →'
            : 'More missions coming soon — Dashboard →'}
      </button>
    ) : null

  return (
    <ProtectedRoute redirectTo="/register">
      <div
        className="min-h-screen flex flex-col text-white"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a',
        }}
      >
        {/* Application shell navbar — now also carries mission info */}
        <div className="shrink-0 flex justify-between items-center px-8 py-3 border-b border-white/5">
          <div className="flex items-center gap-4 shrink-0">
            <a href="/" className="flex items-center gap-2 shrink-0">
              <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12" />
              <span className="text-sm font-semibold">Vortex</span>
            </a>
            <a
              href="/dashboard"
              className="text-xs text-gray-400 hover:text-white transition-colors border-l border-white/10 pl-4"
            >
              ← Dashboard
            </a>
          </div>

          <MissionHeader
            number={MISSION_3.number}
            title={MISSION_3.title}
            track={MISSION_3.track}
            estimatedTime={MISSION_3.estimatedTime}
            progress={progress}
          />
        </div>

        <div className="flex-1 flex flex-col gap-6 px-[5vw] py-6 max-w-6xl mx-auto w-full">
          <StoryCard
            eyebrow={MISSION_3.story.eyebrow}
            lines={storyLines}
            action={storyAction}
            compact
          />

          <div className="grid lg:grid-cols-[7fr_3fr] gap-5 items-start">
            <GitWorkspace workingFiles={workingDirectory} stagedFiles={staged} commits={commits} />
            <GitBrain
              layout="sidebar"
              repositoryStatus="Initialized"
              branch="main"
              head={head}
              workingCount={workingDirectory.length}
              stagedCount={staged.length}
              commits={commits}
              suggestedCommand={suggestedCommand}
            />
          </div>

          <Terminal
            onCommand={runCommand}
            welcomeMessage="This mission only understands: git add <filename>"
          />
        </div>
      </div>
    </ProtectedRoute>
  )
}
