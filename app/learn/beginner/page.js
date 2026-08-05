'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'

const lessons = [
  {
    title: 'What is Git?',
    story: [
      "It's your first day at TechStart.",
      "Your team lead Priya walks over to your desk with a laptop and a smile.",
      "\"Welcome aboard! Before you touch any code, there's one tool you need to know — Git.\"",
      "\"Git is a version control system. It keeps track of every change made to our code, who made it, and when.\"",
      "\"Imagine five people editing the same file at once, without Git that's chaos. With Git, everyone's changes are tracked and merged safely.\"",
    ],
    helpTip: "Not sure? Type `help` in the terminal to see what commands do, or think about what happens when multiple people edit the same file without any tracking system.",
    command: 'help',
    quiz: {
      question: 'What is Git?',
      options: [
        'A cloud storage service for backing up files',
        'A version control system that tracks changes to code',
        'A programming language',
        'A code editor like VS Code',
      ],
      correct: 1,
      explanation: "Exactly! Git is a distributed version control system. It records every change to your code over time, so you can always see what changed, who changed it, and roll back if something breaks.",
      hint: "Think about what problem happens when multiple people edit the same file at the same time. Git was built to solve that.",
    },
  },
  {
    title: 'Git vs GitHub',
    story: [
      "Priya notices your confused look and laughs.",
      "\"Everyone mixes these up at first. Git and GitHub are not the same thing.\"",
      "\"Git is the tool that runs on your computer, it tracks changes locally, no internet needed.\"",
      "\"GitHub is a website that hosts your Git repositories online, so your team can share code, review it, and collaborate.\"",
      "\"So Git is the engine, GitHub is one of many garages where you can park your car.\"",
    ],
    helpTip: "Git runs on your machine. GitHub is a website. Try running commands in the terminal, they all work without any internet connection.",
    command: 'help',
    quiz: {
      question: "What's the real difference between Git and GitHub?",
      options: [
        'They are exactly the same thing',
        'GitHub is a text editor, Git is a browser',
        'Git is the version control tool, GitHub is a website that hosts Git repositories online',
        'Git only works on Windows, GitHub only works on Mac',
      ],
      correct: 2,
      explanation: "Right! Git works locally on your machine and tracks history. GitHub (and similar services like GitLab) hosts your repositories in the cloud so teams can collaborate.",
      hint: "One of them can run entirely offline on your laptop. The other is a website. Which does which?",
    },
  },
  {
    title: 'Your First Repository',
    story: [
      "\"Alright, let's get your hands dirty,\" Priya says, pulling up a terminal.",
      "\"Every project starts the same way, you turn a normal folder into a Git repository.\"",
      "\"You do that with one command: git init.\"",
      "\"That creates a hidden .git folder inside your project. That's where Git quietly stores all the history it's about to track.\"",
      "\"Once you run it, Git starts watching this folder for changes.\"",
    ],
    helpTip: "Try typing `git init` in the terminal to see what actually happens when you create a repository.",
    command: 'git init',
    quiz: {
      question: 'What does the command `git init` actually do?',
      options: [
        'Deletes all files in the folder',
        'Uploads your project to GitHub',
        'Initializes a new Git repository by creating a hidden .git folder',
        'Installs Git on your computer',
      ],
      correct: 2,
      explanation: "That's it! `git init` turns your current folder into a Git repository by creating a hidden .git directory, which stores all the tracking data and history.",
      hint: "The command name is a big clue, think about what \"init\" is short for.",
    },
  },
  {
    title: 'Making Commits',
    story: [
      "\"Now that the repo exists, let's save some actual progress,\" Priya says.",
      "\"First, you stage your changes with git add, that tells Git which files you want to include.\"",
      "\"Then you save a snapshot with git commit -m \\\"your message\\\". Think of a commit as a checkpoint in a video game.\"",
      "\"Each commit has a message describing what changed, so six months from now, you'll know exactly why.\"",
      "\"Small, frequent commits with clear messages will save you so much pain later, trust me.\"",
    ],
    helpTip: 'Try running `git add .` followed by `git commit -m "your message"` in the terminal to see the flow in action.',
    command: 'git add . && git commit -m "message"',
    quiz: {
      question: 'What does a Git commit represent?',
      options: [
        'A permanent deletion of old code',
        'A saved snapshot of your staged changes, with a message describing them',
        'A live sync with GitHub',
        'A backup of your entire computer',
      ],
      correct: 1,
      explanation: "Correct! A commit is a snapshot of your staged changes at a point in time, along with a message explaining what changed and why. It's like a save point you can always return to.",
      hint: "Think \"checkpoint\" or \"save point\", what would you call a saved snapshot of progress?",
    },
  },
  {
    title: 'Checking Status',
    story: [
      "Priya glances at your screen. \"Before every commit, get in the habit of checking git status.\"",
      "\"It tells you exactly what's going on, which files you've changed, which are staged, and which Git isn't tracking yet.\"",
      "\"It's basically Git's way of saying 'here's what's different right now.'\"",
      "\"I run it constantly, before adding, before committing, whenever I'm unsure. It never lies to you.\"",
      "\"Master this one habit and you'll avoid 90% of beginner Git mistakes.\"",
    ],
    helpTip: "Try running `git status` in the terminal, it will tell you exactly what Git sees right now.",
    command: 'git status',
    quiz: {
      question: 'What does `git status` show you?',
      options: [
        'The current state of your working directory, modified/staged/untracked files',
        'The commit history of the project',
        'Your internet connection status',
        'A list of all GitHub repositories',
      ],
      correct: 0,
      explanation: "Nailed it! `git status` shows the current state of your working directory, which files are modified, staged for commit, or untracked. It's the command you'll run constantly.",
      hint: "The command literally says \"status\", think about what current-state information would be useful before you commit.",
    },
  },
]

function processCommand(cmd) {
  const trimmed = cmd.trim()

  if (trimmed === 'git init') {
    return ['Initialized empty Git repository in /home/user/project/.git/']
  }
  if (trimmed === 'git status') {
    return [
      'On branch main',
      '',
      'No commits yet',
      '',
      'nothing to commit (create/copy files and use "git add" to track)',
    ]
  }
  if (trimmed === 'git add .') {
    return ['(no output — that\'s normal) Your changes are now staged for commit.']
  }
  if (/^git commit -m/.test(trimmed)) {
    const match = trimmed.match(/-m\s+"([^"]*)"|-m\s+'([^']*)'/)
    const message = (match && (match[1] || match[2])) || ''
    if (!message) {
      return ['error: switch `m` requires a value', 'Try: git commit -m "your message here"']
    }
    return [`[main (root-commit) 7a3f9c1] ${message}`, ' 1 file changed, 3 insertions(+)']
  }
  if (trimmed === 'help') {
    return [
      'Available commands:',
      '  git init              Create a new repository',
      '  git status             Show the working tree status',
      '  git add .              Stage all changes',
      '  git commit -m "msg"    Save a snapshot with a message',
      '  clear                  Clear the terminal',
    ]
  }
  if (trimmed === '') {
    return []
  }
  return [`command not found: ${trimmed}`, "Type 'help' to see available commands."]
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export default function BeginnerLesson() {
  const router = useRouter()
  const [lessonIndex, setLessonIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [status, setStatus] = useState('unanswered') // unanswered | correct | wrong
  const [finished, setFinished] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [showPopup, setShowPopup] = useState(true)
  const [showHelp, setShowHelp] = useState(false)
  const [startTime] = useState(() => Date.now())

  const [terminalLines, setTerminalLines] = useState([
    { type: 'output', text: 'Welcome to the Vortex terminal. Type "help" to see available commands.' },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [histIndex, setHistIndex] = useState(null)
  const terminalBodyRef = useRef(null)
  const inputRef = useRef(null)

  const lesson = lessons[lessonIndex]
  const total = lessons.length


  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight
    }
  }, [terminalLines])

  const selectOption = (i) => {
    if (status === 'correct') return
    setSelected(i)
    setStatus(i === lesson.quiz.correct ? 'correct' : 'wrong')
  }

  const goNext = () => {
    if (lessonIndex === total - 1) {
      setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000))
      setFinished(true)
      return
    }
    setLessonIndex(lessonIndex + 1)
    setSelected(null)
    setStatus('unanswered')
    setShowPopup(true)
    setShowHelp(false)
  }

  const submitCommand = () => {
    const cmd = input
    if (cmd.trim() === '') {
      setInput('')
      return
    }
    if (cmd.trim().toLowerCase() === 'clear') {
      setTerminalLines([])
      setCmdHistory(h => [...h, cmd])
      setHistIndex(null)
      setInput('')
      return
    }
    const output = processCommand(cmd)
    setTerminalLines(lines => [
      ...lines,
      { type: 'input', text: cmd },
      ...output.map(text => ({ type: 'output', text })),
    ])
    setCmdHistory(h => [...h, cmd])
    setHistIndex(null)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      submitCommand()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length === 0) return
      const newIndex = histIndex === null ? cmdHistory.length - 1 : Math.max(0, histIndex - 1)
      setHistIndex(newIndex)
      setInput(cmdHistory[newIndex])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (histIndex === null) return
      const newIndex = histIndex + 1
      if (newIndex >= cmdHistory.length) {
        setHistIndex(null)
        setInput('')
      } else {
        setHistIndex(newIndex)
        setInput(cmdHistory[newIndex])
      }
    }
  }

  return (
    <ProtectedRoute redirectTo="/register">
    <div
      className="min-h-screen text-white flex flex-col relative"
      style={{
        background: 'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a'
      }}
    >
      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-5 border-b border-white/5">
        <a href="/" className="flex items-center gap-2">
          <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12" />
          <span className="text-sm font-semibold">Vortex</span>
        </a>
        <div className="flex items-center gap-2 text-xs bg-indigo-400/10 border border-indigo-400/20 text-indigo-300 px-3 py-1.5 rounded-full font-mono">
          $ git init
        </div>
      </div>

      {!finished ? (
        <div className="flex-1 max-w-5xl mx-auto w-full px-8 py-10">
          {/* Progress bar */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">
                Lesson {lessonIndex + 1}/{total}
              </span>
              <span className="text-sm text-indigo-300 font-medium">{lesson.title}</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                style={{ width: `${((lessonIndex + (status === 'correct' ? 1 : 0)) / total) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* Left: terminal */}
            <div
              className="rounded-2xl border border-white/10 bg-black/60 overflow-hidden flex flex-col"
              style={{ height: '480px' }}
              onClick={() => inputRef.current?.focus()}
            >
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5 shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-gray-500 font-mono">user@vortex: ~/project</span>
              </div>
              <div
                ref={terminalBodyRef}
                className="flex-1 overflow-y-auto px-4 py-3 font-mono text-sm space-y-1"
              >
                {terminalLines.map((line, i) => (
                  <div
                    key={i}
                    className={line.type === 'input' ? 'text-white' : 'text-green-400'}
                  >
                    {line.type === 'input' ? (
                      <>
                        <span className="text-indigo-300">user@vortex:~$</span> {line.text}
                      </>
                    ) : (
                      line.text || ' '
                    )}
                  </div>
                ))}
                <div className="flex items-center text-white">
                  <span className="text-indigo-300 mr-2 shrink-0">user@vortex:~$</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 bg-transparent outline-none text-white font-mono"
                    spellCheck={false}
                    autoFocus
                    autoComplete="off"
                  />
                </div>
              </div>
            </div>

            {/* Right: quiz */}
            <div className="rounded-2xl p-6 border border-indigo-500/30 bg-indigo-500/5">
              <p className="text-xs text-indigo-400 font-mono mb-2">Quick check</p>
              <h3 className="text-lg font-semibold mb-5">{lesson.quiz.question}</h3>

              <div className="space-y-3 mb-5">
                {lesson.quiz.options.map((opt, i) => {
                  const isSelected = selected === i
                  const isCorrectAnswer = status === 'correct' && i === lesson.quiz.correct
                  const isWrongSelected = status === 'wrong' && isSelected

                  return (
                    <button
                      key={i}
                      onClick={() => selectOption(i)}
                      disabled={status === 'correct'}
                      className={`w-full text-left px-4 py-3 rounded-lg text-sm border transition-all
                        ${isCorrectAnswer
                          ? 'border-green-500/50 bg-green-500/10 text-green-300'
                          : isWrongSelected
                            ? 'border-red-500/50 bg-red-500/10 text-red-300'
                            : 'border-white/10 bg-white/2 text-gray-300 hover:border-indigo-400/40 hover:bg-white/5'
                        }
                        ${status === 'correct' ? 'cursor-default' : 'cursor-pointer'}
                      `}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>

              {status === 'wrong' && (
                <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 px-4 py-3 mb-5">
                  <p className="text-xs text-yellow-400 font-medium mb-1">Hint</p>
                  <p className="text-sm text-gray-300">{lesson.quiz.hint}</p>
                </div>
              )}

              {status === 'correct' && (
                <div className="rounded-lg border border-green-500/30 bg-green-500/5 px-4 py-3 mb-5">
                  <p className="text-xs text-green-400 font-medium mb-1">Correct!</p>
                  <p className="text-sm text-gray-300">{lesson.quiz.explanation}</p>
                </div>
              )}

              {status === 'correct' && (
                <button
                  onClick={goNext}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  {lessonIndex === total - 1 ? 'Finish' : 'Next Lesson'} &#8594;
                </button>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-8 py-12 text-center">
          <h1 className="text-4xl font-bold mb-3 tracking-tight">
            You completed Git Init!!
          </h1>
          <p className="text-gray-400 mb-10">
            You now understand Git basics
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl w-full mb-8">
            {[
              { label: 'XP Earned', value: '100 XP' },
              { label: 'Lessons', value: `${total}/${total}` },
              { label: 'Badge', value: 'Git Initiate' },
              { label: 'Time', value: formatTime(elapsedSeconds) },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5"
              >
                <p className="text-xl font-bold text-indigo-300 mb-1">{stat.value}</p>
                <p className="text-xs text-gray-500 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Badge display */}
          <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/5 px-8 py-8 max-w-sm w-full mb-10 flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-4xl mb-4 shadow-lg shadow-indigo-500/30">
              🏆
            </div>
            <h2 className="text-lg font-bold mb-1">Git Initiate</h2>
            <p className="text-sm text-gray-400">Completed the Init level</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Continue to Dashboard &#8594;
            </button>
            <button
              disabled
              className="flex-1 bg-white/5 border border-white/10 text-gray-500 py-2.5 rounded-lg text-sm font-medium cursor-not-allowed flex items-center justify-center gap-2"
            >
              Start Commit Level
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full">Soon</span>
            </button>
          </div>
        </div>
      )}

      {/* Priya popup, shown before each lesson */}
      {!finished && showPopup && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="max-w-md w-full rounded-2xl border border-indigo-500/30 bg-[#12121c] p-7 shadow-2xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-base font-semibold text-indigo-300">
                P
              </div>
              <div>
                <p className="text-sm font-medium">Priya</p>
                <p className="text-xs text-gray-500">Team Lead, TechStart</p>
              </div>
            </div>

            <p className="text-xs text-indigo-400 font-mono mb-1">
              Lesson {lessonIndex + 1}/{total}
            </p>
            <h2 className="text-xl font-bold mb-4">{lesson.title}</h2>

            <div className="space-y-3 mb-6 max-h-72 overflow-y-auto pr-1">
              {lesson.story.map((line, i) => (
                <p key={i} className="text-gray-300 text-sm leading-relaxed">
                  {line}
                </p>
              ))}
            </div>

            <button
              onClick={() => setShowPopup(false)}
              className="w-full bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Got it! Let&apos;s start
            </button>
          </div>
        </div>
      )}

      {/* Floating help button */}
      {!finished && !showPopup && (
        <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
          {showHelp && (
            <div className="w-72 rounded-2xl border border-indigo-500/30 bg-[#12121c] p-5 shadow-2xl">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-xs font-semibold text-indigo-300">
                  P
                </div>
                <p className="text-sm font-medium">Need help?</p>
              </div>
              <p className="text-xs text-indigo-400 font-mono mb-1">{lesson.title}</p>
              <p className="text-sm text-gray-300 leading-relaxed mb-4">{lesson.helpTip}</p>
              <p className="text-xs text-gray-500 mb-1.5">Try this command:</p>
              <div className="font-mono text-xs bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-green-400">
                {lesson.command}
              </div>
            </div>
          )}
          <button
            onClick={() => setShowHelp(v => !v)}
            className="w-14 h-14 rounded-full bg-purple-600 hover:bg-purple-500 shadow-lg flex items-center justify-center text-lg font-bold transition-colors"
            aria-label="Toggle Priya's help"
          >
            P
          </button>
        </div>
      )}
    </div>
    </ProtectedRoute>
  )
}
