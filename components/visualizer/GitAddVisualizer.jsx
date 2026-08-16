'use client'
import { useStagingSimulator } from '@/hooks/useStagingSimulator'
import { WorkingDirectory } from './WorkingDirectory'
import { StagingArea } from './StagingArea'
import { GitBrain } from './GitBrain'
import { Terminal } from './Terminal'
import { PriyaDialogue } from './PriyaDialogue'

const DEFAULT_FILES = ['index.js', 'App.css', 'README.md']

const BEFORE_ADD_LINES = [
  '"See those files on the left? That\'s your Working Directory, everything you\'ve touched but Git isn\'t tracking for the next save yet."',
  '"The Staging Area on the right is like a waiting room. You put files there when you decide \'I want this in my next commit.\'"',
  '"Try it, run git add followed by a filename in the terminal below."',
]

function afterAddLines(filename) {
  return [
    `"Nice, ${filename} just moved into the Staging Area."`,
    '"But don\'t get confused, staged is not the same as committed. Git hasn\'t saved a permanent snapshot yet."',
    '"Staging just means \'I want this included.\' The actual save happens with git commit, that\'s next."',
  ]
}

export function GitAddVisualizer({ initialFiles = DEFAULT_FILES }) {
  const { workingDirectory, staged, commits, head, hasStagedOnce, suggestedCommand, runCommand } =
    useStagingSimulator({ initialFiles })

  const handleCommand = (cmd) => runCommand(cmd)

  const priyaLines = hasStagedOnce ? afterAddLines(staged[staged.length - 1]) : BEFORE_ADD_LINES

  return (
    <div className="flex flex-col gap-5">
      <div className="grid md:grid-cols-2 gap-5">
        <WorkingDirectory files={workingDirectory} />
        <StagingArea files={staged} />
      </div>

      <GitBrain
        workingCount={workingDirectory.length}
        stagedCount={staged.length}
        commits={commits}
        head={head}
        suggestedCommand={suggestedCommand}
      />

      <PriyaDialogue
        title={hasStagedOnce ? 'explaining what just happened' : 'live in your workspace'}
        lines={priyaLines}
      />

      <Terminal
        onCommand={handleCommand}
        welcomeMessage='This stage only understands: git add <filename>'
      />
    </div>
  )
}
