export const MISSION_1 = {
  id: 'beginner-1',
  number: 1,
  title: 'Welcome to TechStart',
  track: 'Git Basics',
  estimatedTime: '4 min',
  timeline: [
    { label: 'Day 1', detail: 'Login page started' },
    { label: 'Day 2', detail: "Login page finished — yesterday" },
    { label: 'Today', detail: 'Reviewing the project' },
  ],
  explanation: {
    question: 'Why does version control exist?',
    options: [
      {
        id: 'a',
        text: 'Because deleted work has nowhere else to exist unless something else kept a copy of it.',
        correct: true,
      },
      { id: 'b', text: 'Because it makes the code run faster.', correct: false },
      { id: 'c', text: "Because it's required by every company.", correct: false },
    ],
    hint: "Not quite — think about what actually happens to yesterday's work if nothing else saved a copy of it.",
  },
  story: {
    eyebrow: 'Monday • 9:00 AM',
    intro: [
      "Welcome to TechStart — today's your first day.",
      "Before you write any code, there's something every developer learns the hard way.",
      "What happens if we accidentally delete yesterday's work?",
    ],
    learning: [
      'Take a look at the project history below, then flip between Without Git and With Git.',
      "Once you've seen the difference, tell me why version control exists.",
    ],
    complete: [
      "Exactly — that's why version control exists.",
      'Every snapshot you save stays recoverable, even after today.',
    ],
  },
}

export const MISSION_3 = {
  id: 'beginner-3',
  number: 3,
  title: 'Preparing Changes',
  track: 'Git Basics',
  estimatedTime: '8 min',
  files: ['login.js', 'README.md', 'app.js'],
  story: {
    eyebrow: 'Monday • 9:00 AM',
    intro: [
      'Yesterday our Login page disappeared.',
      "Today I'll show you how developers make sure that never happens.",
    ],
    experimenting: [
      'Every file you touch lives in your Working Directory until you tell Git otherwise.',
      'Run git add <filename> below to move a file into the Staging Area, that marks it for the next save.',
    ],
    explained: (filename) => [
      `Nice, ${filename} just moved into the Staging Area.`,
      "Staged isn't saved yet, Git is just holding it, ready for a commit whenever you are.",
    ],
    complete: [
      'Every file is staged, nice work.',
      'You now understand Working Directory → Staging Area.',
    ],
  },
}

// Declared after MISSION_3 because it reuses MISSION_3.files as its working
// directory seed — this is the repository Mission 3 later assumes already
// exists, so the two missions share one file list rather than each
// inventing its own.
export const MISSION_2 = {
  id: 'beginner-2',
  number: 2,
  title: 'Your First Repository',
  track: 'Git Basics',
  estimatedTime: '4 min',
  files: MISSION_3.files,
  story: {
    eyebrow: 'Monday • 10:00 AM',
    intro: [
      "Priya's handing you a new feature to start: the login page.",
      "Before you touch any code, she wants this folder to actually be a Git repository.",
      "Right now, Git doesn't know this folder exists.",
    ],
    experimenting: [
      "This folder isn't tracked yet — try git status and see what Git says about it.",
      'Then run git init to make it a real repository.',
    ],
    complete: [
      'Now this is a real Git repository — Git is watching this folder.',
      "Next, you'll turn these files into your first commit.",
    ],
  },
}

// Fixed, pre-seeded commit history for Mission 5 — a self-contained
// investigation, unrelated to whatever Mission 3/4's own (ephemeral,
// per-session) simulator state happens to hold. Oldest first, matching
// useStagingSimulator's existing commitList ordering convention (last
// element is HEAD).
export const MISSION_5 = {
  id: 'beginner-5',
  number: 5,
  title: 'Time Travel',
  track: 'Git Basics',
  estimatedTime: '6 min',
  bugCommitHash: 'c7a3d80',
  hint: "Not quite — open that commit again with git show and look closely at the condition it changed.",
  commits: [
    {
      hash: 'a1b2c3d',
      message: 'Initial commit — scaffold the project',
      parentHash: null,
      files: [
        { filename: 'README.md', diff: ['+ # TechStart', '+ Getting started guide coming soon.'] },
        { filename: 'app.js', diff: ['+ function init() {', "+   console.log('App started')", '+ }'] },
      ],
    },
    {
      hash: 'b4e91f2',
      message: 'Add login page',
      parentHash: 'a1b2c3d',
      files: [
        {
          filename: 'login.js',
          diff: [
            '+ function renderLoginForm() {',
            "+   showForm('login')",
            '+ }',
            '+',
            '+ function handleLogin(username, password) {',
            '+   authenticate(username, password)',
            '+ }',
          ],
        },
      ],
    },
    {
      hash: 'c7a3d80',
      message: 'Add password validation to login',
      parentHash: 'b4e91f2',
      files: [
        {
          filename: 'login.js',
          diff: [
            '  function handleLogin(username, password) {',
            '+   if (isValid(password)) {',
            "+     showError('Invalid password')",
            '+     return',
            '+   }',
            '    authenticate(username, password)',
            '  }',
          ],
        },
      ],
    },
    {
      hash: 'd92f6e1',
      message: 'Update README with setup instructions',
      parentHash: 'c7a3d80',
      files: [
        {
          filename: 'README.md',
          diff: [
            '  # TechStart',
            '- Getting started guide coming soon.',
            '+ ## Setup',
            '+ 1. Clone the repo',
            '+ 2. Run npm install',
            '+ 3. Run npm start',
          ],
        },
      ],
    },
    {
      hash: 'e0c48a5',
      message: 'Polish app entry point',
      parentHash: 'd92f6e1',
      files: [
        {
          filename: 'app.js',
          diff: [
            '  function init() {',
            "-   console.log('App started')",
            "+   console.log('TechStart is running')",
            '  }',
          ],
        },
      ],
    },
  ],
  story: {
    eyebrow: 'Wednesday • 9:00 AM',
    intro: [
      "TechStart's login page is broken again.",
      '"Find out exactly which change caused it," Priya says. "The history already has the answer."',
      "Nobody's asking you to fix it yet — just find the commit responsible.",
    ],
    investigating: [
      'Start with git log to see the whole timeline.',
      'Then git show a commit to inspect it, or git diff two commits to compare them.',
    ],
    complete: [
      "That's the one — a single flipped condition broke every valid login.",
      'You just found a real bug the same way developers do: by reading history, not guessing.',
    ],
  },
}

export const MISSION_4 = {
  id: 'beginner-4',
  number: 4,
  title: 'Save TechStart',
  track: 'Git Basics',
  estimatedTime: '6 min',
  files: ['login.js', 'README.md', 'app.js'],
  story: {
    eyebrow: 'Tuesday • 9:00 AM',
    intro: [
      'Yesterday you completed the Login page.',
      'Today it accidentally disappeared.',
      "Let's make sure that never happens again.",
    ],
    experimenting: [
      "Those three files are staged already, right where Mission 3 left them.",
      'Staged isn\'t saved. Run git commit -m "<message>" below to actually save this snapshot.',
    ],
    complete: [
      "That commit is permanent now, Git gave it a real SHA-256 hash and moved HEAD onto it.",
      "This is exactly what would have saved yesterday's Login page.",
    ],
  },
}
