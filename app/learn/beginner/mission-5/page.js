'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { MissionHeader } from '@/components/mission/MissionHeader'
import { StoryCard } from '@/components/mission/StoryCard'
import { RepositoryArea } from '@/components/mission/RepositoryArea'
import { CommitCheck } from '@/components/mission/CommitCheck'
import { GitBrain } from '@/components/visualizer/GitBrain'
import { Terminal } from '@/components/visualizer/Terminal'
import { useStagingSimulator } from '@/hooks/useStagingSimulator'
import { useAuth } from '@/hooks/useAuth'
import { completeMission } from '@/lib/api/mission'
import { MISSION_5 } from '@/constants/missionData'
import { getNextMission, isBeginnerTrackComplete } from '@/constants/curriculum'

export default function TimeTravelMission() {
  const router = useRouter()
  const { user, refreshUser } = useAuth()
  const [started, setStarted] = useState(false)
  const [solved, setSolved] = useState(false)
  const reportedRef = useRef(false)

  const { commitList, commits, head, suggestedCommand, runCommand } = useStagingSimulator({
    allowLog: true,
    initialCommits: MISSION_5.commits,
  })

  const missionComplete = solved
  const progress = missionComplete ? 100 : started ? 50 : 0

  const nextMission = getNextMission(user?.completedMissions ?? [], MISSION_5.id)
  const trackComplete = isBeginnerTrackComplete(user?.completedMissions ?? [], MISSION_5.id)

  useEffect(() => {
    if (!missionComplete || reportedRef.current) return
    reportedRef.current = true
    completeMission(MISSION_5.id)
      .then((result) => {
        if (result.ok) refreshUser()
      })
      .catch(() => {})
  }, [missionComplete, refreshUser])

  const phase = !started ? 'intro' : missionComplete ? 'complete' : 'investigating'

  const storyLines =
    phase === 'intro'
      ? MISSION_5.story.intro
      : phase === 'complete'
        ? MISSION_5.story.complete
        : MISSION_5.story.investigating

  const storyAction =
    phase === 'intro' ? (
      <button
        onClick={() => setStarted(true)}
        className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap"
      >
        Start Investigation →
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
            number={MISSION_5.number}
            title={MISSION_5.title}
            track={MISSION_5.track}
            estimatedTime={MISSION_5.estimatedTime}
            progress={progress}
          />
        </div>

        <div className="flex-1 flex flex-col gap-6 px-[5vw] py-6 max-w-6xl mx-auto w-full">
          <StoryCard eyebrow={MISSION_5.story.eyebrow} lines={storyLines} action={storyAction} compact />

          {started && (
            <>
              <div className="grid lg:grid-cols-[7fr_3fr] gap-5 items-start">
                <div className="flex flex-col gap-5">
                  <RepositoryArea commits={commits} commitList={commitList} />
                  <CommitCheck
                    commits={commitList}
                    correctHash={MISSION_5.bugCommitHash}
                    hint={MISSION_5.hint}
                    onCorrect={() => setSolved(true)}
                  />
                </div>
                <GitBrain
                  layout="sidebar"
                  repositoryStatus="Initialized"
                  branch="main"
                  head={head}
                  workingCount={0}
                  stagedCount={0}
                  commits={commits}
                  suggestedCommand={suggestedCommand}
                />
              </div>

              <Terminal
                onCommand={runCommand}
                welcomeMessage="This mission understands: git log, git show <hash>, git diff <hash1> <hash2>"
              />
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
