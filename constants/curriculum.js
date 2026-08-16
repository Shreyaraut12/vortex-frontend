import { MISSION_1, MISSION_2, MISSION_3, MISSION_4, MISSION_5 } from './missionData'

export const LEARNING_LEVELS = [
  {
    id: 'beginner',
    name: 'Beginner',
    command: 'git init',
    desc: 'Perfect for absolute beginners. Learn what Git is, why it exists, and how to use it for the first time.',
    topics: ['What is Git?', 'Git vs GitHub', 'Your first repo', 'Making commits'],
    available: true,
    missionsRoute: '/learn/beginner/missions',
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    command: 'git commit',
    desc: 'For developers who know the basics. Learn branching, merging, and team workflows.',
    topics: ['Branching', 'Merging', 'Pull Requests', 'Conflicts'],
    available: false,
    missionsRoute: null,
  },
  {
    id: 'advanced',
    name: 'Advanced',
    command: 'git merge',
    desc: 'Master Git internals. Understand SHA hashing, rebase, cherry-pick and advanced workflows.',
    topics: ['Git internals', 'Rebase', 'Cherry-pick', 'SHA hashing'],
    available: false,
    missionsRoute: null,
  },
]

// Track 1 — Git Foundations, from docs/11_GIT_CURRICULUM.md.
// All five missions have built interactive experiences.
// `requires` names the `id` of the mission that must be completed first.
// null means no prerequisite is enforced — either it's the entry point,
// or its real prerequisite doesn't have a built experience yet, so there's
// nothing a learner could have actually completed to gate it on.
export const BEGINNER_MISSIONS = [
  {
    id: MISSION_1.id,
    number: MISSION_1.number,
    title: MISSION_1.title,
    description: 'What happens if we accidentally delete yesterday’s work?',
    concepts: ['Version Control', 'Repository', 'Snapshot'],
    reward: 'First Steps Badge',
    route: '/learn/beginner/mission-1',
    requires: null,
  },
  {
    id: MISSION_2.id,
    number: MISSION_2.number,
    title: MISSION_2.title,
    description: 'Priya asks you to create a repository for a new feature.',
    concepts: ['Repository', 'Working Directory'],
    reward: 'Repository Creator',
    route: '/learn/beginner/mission-2',
    requires: MISSION_1.id,
  },
  {
    id: MISSION_3.id,
    number: MISSION_3.number,
    title: MISSION_3.title,
    description: 'Working Directory → Staging Area, with Priya.',
    concepts: ['Working Directory', 'Staging Area'],
    reward: 'Git Organizer',
    route: '/learn/beginner',
    requires: MISSION_2.id,
  },
  {
    id: MISSION_4.id,
    number: MISSION_4.number,
    title: MISSION_4.title,
    description: 'Yesterday you completed the Login page. Today it accidentally disappeared.',
    concepts: ['Commit', 'SHA-256', 'HEAD'],
    reward: 'Commit Apprentice',
    route: '/learn/beginner/mission-4',
    requires: MISSION_3.id,
  },
  {
    id: MISSION_5.id,
    number: MISSION_5.number,
    title: MISSION_5.title,
    description: 'Your teammate asks: when exactly did this bug appear?',
    concepts: ['Commit History', 'Timeline', 'Change Comparison'],
    reward: 'Git Explorer',
    route: '/learn/beginner/mission-5',
    requires: MISSION_4.id,
  },
]

// Every mission id at or before `missionId` in the curriculum's declared
// order. Lets a mission's own completion screen say "I'm done" without
// having to separately enumerate every mission that logically precedes it —
// that enumeration lives here once, not copy-pasted into each page.
function missionIdsThrough(missionId) {
  const index = BEGINNER_MISSIONS.findIndex((mission) => mission.id === missionId)
  if (index === -1) return []
  return BEGINNER_MISSIONS.slice(0, index + 1).map((mission) => mission.id)
}

function effectiveCompletedMissions(completedMissions, currentMissionId) {
  if (!currentMissionId) return completedMissions
  return [...new Set([...completedMissions, ...missionIdsThrough(currentMissionId)])]
}

// First mission that's built (has a route), unlocked (no prerequisite, or its
// prerequisite is already completed), and not yet completed. Returns null once
// every built mission is done — callers should show a completion state rather
// than inventing a mission that doesn't exist yet.
//
// `currentMissionId`, if passed, is treated as complete along with every
// mission that precedes it in BEGINNER_MISSIONS. A mission's own completion
// screen should pass its own id here — that way "what's next" doesn't
// depend on whether the live user record has already caught up to every
// earlier mission (e.g. the page was reached directly, or refreshUser()
// hasn't resolved yet).
export function getNextMission(completedMissions = [], currentMissionId = null) {
  const effective = effectiveCompletedMissions(completedMissions, currentMissionId)
  return (
    BEGINNER_MISSIONS.find((mission) => {
      if (!mission.route) return false
      if (effective.includes(mission.id)) return false
      if (mission.requires && !effective.includes(mission.requires)) return false
      return true
    }) ?? null
  )
}

// True only once every mission actually defined in the curriculum — built or
// not — has been completed. getNextMission() returning null is ambiguous on
// its own: it means either "genuinely done" or "the next mission exists in
// the curriculum but hasn't been built yet." This tells those two apart, so
// a completion screen doesn't falsely claim the Beginner track is finished
// just because nothing buildable is left to route to.
export function isBeginnerTrackComplete(completedMissions = [], currentMissionId = null) {
  const effective = effectiveCompletedMissions(completedMissions, currentMissionId)
  return BEGINNER_MISSIONS.every((mission) => effective.includes(mission.id))
}
