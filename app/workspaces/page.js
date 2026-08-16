'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AppShell } from '@/components/shell/AppShell'
import { useRepos } from '@/hooks/useRepos'

export default function Workspaces() {
  const router = useRouter()
  const { repos, createRepo: createRepoRequest } = useRepos()

  const [showForm, setShowForm] = useState(false)
  const [repoName, setRepoName] = useState('')
  const [repoDesc, setRepoDesc] = useState('')

  const createRepo = async () => {
    if (!repoName.trim()) return
    const result = await createRepoRequest({
      name: repoName,
      description: repoDesc,
      visibility: true,
    })
    if (result.ok) {
      setShowForm(false)
      setRepoName('')
      setRepoDesc('')
    }
  }

  return (
    <ProtectedRoute redirectTo="/login">
      <div
        className="min-h-screen text-white flex flex-col"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a',
        }}
      >
        <AppShell />

        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 flex flex-col gap-6 w-full">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-1">Workspaces</h1>
              <p className="text-gray-400 text-sm">
                Real repositories backed by real Git objects — every commit here is a genuine SHA-256 hash.
              </p>
            </div>
            <button
              onClick={() => setShowForm((v) => !v)}
              className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap"
            >
              + New Workspace
            </button>
          </div>

          {showForm && (
            <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5">
              <input
                type="text"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                placeholder="Workspace name"
                className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm mb-3 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <input
                type="text"
                value={repoDesc}
                onChange={(e) => setRepoDesc(e.target.value)}
                placeholder="Description (optional)"
                className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm mb-4 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={createRepo}
                  className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
                >
                  Create Workspace
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-sm text-gray-500 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {repos.length === 0 ? (
            <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-14 text-center text-sm text-gray-500">
              No workspaces yet.
              <br />
              Let&apos;s create your first workspace and see exactly how Git begins tracking your project.
            </div>
          ) : (
            <div className="grid gap-3">
              {repos.map((repo) => (
                <div
                  key={repo._id}
                  onClick={() => router.push(`/repos/${repo._id}`)}
                  className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 hover:border-indigo-400/40 hover:bg-indigo-500/10 transition-colors p-5 cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold text-white truncate">{repo.name}</h4>
                    {repo.description && (
                      <p className="text-gray-500 text-xs mt-1 truncate">{repo.description}</p>
                    )}
                  </div>
                  <span className="text-xs text-gray-500 shrink-0">
                    {repo.visibility ? 'Public' : 'Private'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
