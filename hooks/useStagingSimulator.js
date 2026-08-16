'use client'
import { useCallback, useMemo, useState } from 'react'

const ADD_PATTERN = /^git add\s+(.+)$/
const COMMIT_PATTERN = /^git commit\s+-m\s+["'](.+)["']$/

function parseAdd(cmd) {
  const match = cmd.trim().match(ADD_PATTERN)
  if (!match) return null
  return match[1].trim()
}

function parseCommitMessage(cmd) {
  const match = cmd.trim().match(COMMIT_PATTERN)
  if (!match) return null
  return match[1].trim()
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(input)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
}

export function useStagingSimulator({
  initialFiles = [],
  initialStaged = [],
  allowCommit = false,
  allowInit = false,
  startInitialized = true,
  initialCommits = [],
  allowLog = false,
} = {}) {
  const [workingDirectory, setWorkingDirectory] = useState(initialFiles)
  const [staged, setStaged] = useState(initialStaged)
  const [hasStagedOnce, setHasStagedOnce] = useState(initialStaged.length > 0)
  const [commitList, setCommitList] = useState(initialCommits)
  const [initialized, setInitialized] = useState(startInitialized)

  const suggestedCommand = useMemo(() => {
    if (allowLog) {
      return 'git log'
    }
    if (allowInit) {
      return initialized ? 'git status' : 'git init'
    }
    if (staged.length === 0) {
      return workingDirectory.length > 0 ? `git add ${workingDirectory[0]}` : 'Nothing to do'
    }
    return allowCommit ? 'git commit -m "message"' : 'git commit -m "message" (coming soon)'
  }, [staged, workingDirectory, allowCommit, allowInit, initialized, allowLog])

  const runCommand = useCallback(
    async (cmd) => {
      const trimmed = cmd.trim()
      if (trimmed === '') {
        return { ok: true, lines: [] }
      }

      // Read-only history investigation: git log/show/diff over a fixed,
      // pre-seeded commitList. Nothing here ever mutates state — there's no
      // working directory or staging concept in this mode.
      if (allowLog) {
        if (trimmed === 'git log') {
          const lines = [...commitList].reverse().map((c) => `${c.hash.slice(0, 7)} ${c.message}`)
          return { ok: true, lines }
        }

        const showMatch = trimmed.match(/^git show\s+(\S+)$/)
        if (showMatch) {
          const commit = commitList.find((c) => c.hash.startsWith(showMatch[1]))
          if (!commit) {
            return {
              ok: false,
              lines: [`fatal: ambiguous argument '${showMatch[1]}': unknown revision`],
            }
          }
          const diffLines = (commit.files ?? []).flatMap((f) => [
            `--- ${f.filename}`,
            `+++ ${f.filename}`,
            ...f.diff,
          ])
          return { ok: true, lines: [`commit ${commit.hash}`, commit.message, '', ...diffLines] }
        }
        if (trimmed.startsWith('git show')) {
          return { ok: false, lines: ['Usage: git show <hash>'] }
        }

        const diffMatch = trimmed.match(/^git diff\s+(\S+)\s+(\S+)$/)
        if (diffMatch) {
          const [, rawA, rawB] = diffMatch
          const commitA = commitList.find((c) => c.hash.startsWith(rawA))
          const commitB = commitList.find((c) => c.hash.startsWith(rawB))
          if (!commitA || !commitB) {
            return {
              ok: false,
              lines: [`fatal: ambiguous argument '${!commitA ? rawA : rawB}': unknown revision`],
            }
          }
          if (commitA.hash === commitB.hash) {
            return { ok: true, lines: ['(no changes — same commit)'] }
          }

          const indexA = commitList.findIndex((c) => c.hash === commitA.hash)
          const indexB = commitList.findIndex((c) => c.hash === commitB.hash)
          const olderIndex = Math.min(indexA, indexB)
          const newerIndex = Math.max(indexA, indexB)
          const between = commitList.slice(olderIndex + 1, newerIndex + 1)

          const byFile = new Map()
          for (const c of between) {
            for (const f of c.files ?? []) {
              byFile.set(f.filename, f.diff)
            }
          }

          if (byFile.size === 0) {
            return { ok: true, lines: ['(no changes between these commits)'] }
          }

          const lines = []
          for (const [filename, diff] of byFile) {
            lines.push(`--- ${filename}`, `+++ ${filename}`, ...diff)
          }
          return { ok: true, lines }
        }
        if (trimmed.startsWith('git diff')) {
          return { ok: false, lines: ['Usage: git diff <hash1> <hash2>'] }
        }

        return {
          ok: false,
          lines: [
            `command not found: ${trimmed}`,
            'This stage understands: git log, git show <hash>, git diff <hash1> <hash2>',
          ],
        }
      }

      // Missions that teach git init/git status don't teach add/commit yet —
      // there's no Staging Area rendered for them, so add/commit are treated
      // as not-understood here rather than silently staging into a UI that
      // isn't shown.
      if (allowInit) {
        if (trimmed === 'git init') {
          if (initialized) {
            return { ok: true, lines: ['Reinitialized existing Git repository in ~/project/.git/'] }
          }
          setInitialized(true)
          return { ok: true, lines: ['Initialized empty Git repository in ~/project/.git/'] }
        }

        if (trimmed === 'git status') {
          if (!initialized) {
            return {
              ok: false,
              lines: ['fatal: not a git repository (or any of the parent directories): .git'],
            }
          }
          if (workingDirectory.length === 0) {
            return { ok: true, lines: ['On branch main', 'nothing to commit, working tree clean'] }
          }
          return {
            ok: true,
            lines: [
              'On branch main',
              `Untracked files: ${workingDirectory.join(', ')}`,
              'nothing added to commit but untracked files present (use "git add" to track)',
            ],
          }
        }

        return {
          ok: false,
          lines: [`command not found: ${trimmed}`, 'This stage understands: git init, git status'],
        }
      }

      if (allowCommit && trimmed.startsWith('git commit')) {
        const message = parseCommitMessage(trimmed)

        if (!message) {
          return { ok: false, lines: ['Usage: git commit -m "<message>"'] }
        }

        if (staged.length === 0) {
          return {
            ok: false,
            lines: ['nothing to commit (staging area is empty)', 'use "git add <filename>" first'],
          }
        }

        const parentHash = commitList.length > 0 ? commitList[commitList.length - 1].hash : null
        const hash = await sha256Hex(`${message}${Date.now()}`)
        const filesCommitted = staged.length
        const newCommit = { message, hash, parentHash, createdAt: Date.now() }

        setCommitList((list) => [...list, newCommit])
        setStaged([])

        return {
          ok: true,
          lines: [
            `[main ${hash.slice(0, 7)}] ${message}`,
            `${filesCommitted} file${filesCommitted === 1 ? '' : 's'} committed.`,
          ],
          commit: newCommit,
        }
      }

      const filename = parseAdd(trimmed)

      if (!trimmed.startsWith('git add') && filename === null) {
        return {
          ok: false,
          lines: [
            `command not found: ${trimmed}`,
            allowCommit
              ? 'This stage understands: git add <filename>, git commit -m "<message>"'
              : 'This stage only understands: git add <filename>',
          ],
        }
      }

      if (filename === null || filename === '') {
        return {
          ok: false,
          lines: ['Usage: git add <filename>'],
        }
      }

      if (!workingDirectory.includes(filename)) {
        const alreadyStaged = staged.includes(filename)
        return {
          ok: false,
          lines: alreadyStaged
            ? [`'${filename}' is already staged.`]
            : [`fatal: pathspec '${filename}' did not match any files`],
        }
      }

      setWorkingDirectory((files) => files.filter((f) => f !== filename))
      setStaged((files) => [...files, filename])
      setHasStagedOnce(true)

      return {
        ok: true,
        lines: [`(no output — that's normal) '${filename}' is now staged.`],
        stagedFile: filename,
      }
    },
    [workingDirectory, staged, commitList, allowCommit, allowInit, initialized, allowLog]
  )

  return {
    workingDirectory,
    staged,
    commits: commitList.length,
    commitList,
    head: commitList.length > 0 ? commitList[commitList.length - 1].hash.slice(0, 7) : null,
    hasStagedOnce,
    initialized,
    suggestedCommand,
    runCommand,
  }
}
