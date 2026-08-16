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
import { MISSION_4 } from '@/constants/missionData'
import { getNextMission, isBeginnerTrackComplete } from '@/constants/curriculum'

export default function SaveTechStartMission() {
  const router = useRouter()
  const { user, refreshUser } = useAuth()
  const [started, setStarted] = useState(false)
  const reportedRef = useRef(false)

  const { workingDirectory, staged, commits, commitList, head, suggestedCommand, runCommand } =
    useStagingSimulator({ initialFiles: [], initialStaged: MISSION_4.files, allowCommit: true })

  const missionComplete = commits >= 1
  const progress = missionComplete ? 100 : 0

  // See Mission 3 for why this is derived locally instead of waiting on refreshUser.
  const nextMission = getNextMission(user?.completedMissions ?? [], MISSION_4.id)
  const trackComplete = isBeginnerTrackComplete(user?.completedMissions ?? [], MISSION_4.id)

  useEffect(() => {
    if (!missionComplete || reportedRef.current) return
    reportedRef.current = true
    completeMission(MISSION_4.id)
      .then((result) => {
        if (result.ok) refreshUser()
      })
      .catch(() => {})
  }, [missionComplete, refreshUser])

  const phase = !started ? 'intro' : missionComplete ? 'complete' : 'experimenting'

  const storyLines =
    phase === 'intro'
      ? MISSION_4.story.intro
      : phase === 'complete'
        ? MISSION_4.story.complete
        : MISSION_4.story.experimenting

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
            number={MISSION_4.number}
            title={MISSION_4.title}
            track={MISSION_4.track}
            estimatedTime={MISSION_4.estimatedTime}
            progress={progress}
          />
        </div>

        <div className="flex-1 flex flex-col gap-6 px-[5vw] py-6 max-w-6xl mx-auto w-full">
          <StoryCard
            eyebrow={MISSION_4.story.eyebrow}
            lines={storyLines}
            action={storyAction}
            compact
          />

          <div className="grid lg:grid-cols-[7fr_3fr] gap-5 items-start">
            <GitWorkspace
              workingFiles={workingDirectory}
              stagedFiles={staged}
              commits={commits}
              commitList={commitList}
            />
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
            welcomeMessage='This mission understands: git commit -m "<message>"'
          />
        </div>
      </div>
    </ProtectedRoute>
  )
}
