'use client'
import { useCallback, useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import * as commitApi from '@/lib/api/commit'
import * as aiApi from '@/lib/api/ai'

export default function RepoPage() {
  const [commits, setCommits] = useState([])
  const { id } = useParams()
  const router = useRouter()
  const { token } = useAuth()
  const [showCommitForm, setShowCommitForm] = useState(false)
  const [commitMessage, setCommitMessage] = useState('')
  const [commitFiles, setCommitFiles] = useState('')
  const [aiExplanation, setAiExplanation] = useState('')
  const [aiLoading, setAiLoading] = useState(false)

  const fetchCommits = useCallback(async () => {
    const result = await commitApi.listCommits(id)
    if (result.ok) {
      setCommits(result.data.commits)
    }
  }, [id])

  useEffect(() => {
    if (!token) return
    fetchCommits()
  }, [token, fetchCommits])

  const createCommit = async () => {
    if (!commitMessage.trim()) return
    const filesArray = commitFiles
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean)

    const result = await commitApi.createCommit({
      message: commitMessage,
      repoId: id,
      files: filesArray,
    })

    if (result.ok) {
      setShowCommitForm(false)
      setCommitMessage('')
      setCommitFiles('')
      setAiExplanation('')
      fetchCommits()
    }
  }

  const generateCommitMessage = async () => {
    if (!commitFiles) return

    setAiLoading(true)
    const filesArray = commitFiles
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean)

    const result = await aiApi.generateCommitMessage(filesArray)

    if (result.ok) {
      setCommitMessage(result.data.message)
      setAiExplanation(result.data.explanation)
    }
    setAiLoading(false)
  }

  return (
    <ProtectedRoute redirectTo="/login">
      <div
        className="min-h-screen text-white"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.35) 0%, rgba(139, 92, 246, 0.1) 40%, transparent 70%), #0a0a0a',
        }}
      >
        <div className="max-w-3xl mx-auto px-8 py-10">
          <button
            onClick={() => router.push('/dashboard')}
            className="text-gray-500 hover:text-white transition-colors mb-8 flex items-center gap-2 text-sm"
          >
            ← Back to Dashboard
          </button>

          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-[11px] text-indigo-400 font-mono uppercase tracking-wide mb-1.5">
                Repository
              </p>
              <h1 className="text-2xl font-bold tracking-tight">Commit History</h1>
            </div>
            <button
              onClick={() => setShowCommitForm(!showCommitForm)}
              className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              + New Commit
            </button>
          </div>

          {showCommitForm && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 mb-8">
              <h2 className="text-sm font-semibold text-gray-200 mb-4">Create Commit</h2>

              <input
                type="text"
                value={commitFiles}
                onChange={(e) => setCommitFiles(e.target.value)}
                placeholder="Files changed (comma separated: index.js, app.js)"
                className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm mb-3 focus:outline-none focus:border-indigo-500 transition-colors"
              />

              <input
                type="text"
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
                placeholder="Commit message..."
                className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm mb-4 focus:outline-none focus:border-indigo-500 transition-colors"
              />

              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={createCommit}
                  className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  Commit
                </button>
                <button
                  onClick={generateCommitMessage}
                  disabled={aiLoading || !commitFiles}
                  className="border border-purple-400/30 bg-purple-500/10 hover:bg-purple-500/20 disabled:opacity-40 disabled:cursor-not-allowed text-purple-300 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  {aiLoading ? 'Generating…' : '✨ Generate with AI'}
                </button>
              </div>

              {aiExplanation && (
                <div className="bg-purple-500/10 border border-purple-500/20 text-purple-300 px-4 py-3 rounded-lg text-sm">
                  💡 {aiExplanation}
                </div>
              )}
            </div>
          )}

          {commits.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-14 text-center text-sm text-gray-500">
              No commits yet — every commit here gets a real SHA-256 hash.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {commits.map((commit) => (
                <div
                  key={commit._id}
                  className="rounded-xl border border-white/10 bg-white/5 p-5 border-l-2 border-l-indigo-500"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0">
                      <h2 className="text-sm font-medium text-white truncate">{commit.message}</h2>
                      <p className="text-gray-500 text-xs mt-1">
                        {commit.files.length} file{commit.files.length === 1 ? '' : 's'} changed
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-indigo-400 font-mono text-xs">{commit.hash.substring(0, 7)}</p>
                      <p className="text-gray-600 text-xs mt-1">
                        {new Date(commit.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {commit.parentCommit ? (
                    <p className="text-gray-600 text-xs mt-3 font-mono">
                      parent: {commit.parentCommit.toString().substring(0, 7)}
                    </p>
                  ) : (
                    <p className="text-green-500/70 text-xs mt-3">🌱 Initial commit</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
