'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useRepos } from '@/hooks/useRepos'

export default function Dashboard() {
  const router = useRouter()
  const { repos, createRepo: createRepoRequest } = useRepos()
  const [showForm, setShowForm] = useState(false)
  const [repoName, setRepoName] = useState('')
  const [repoDesc, setRepoDesc] = useState('')

  const createRepo = async () => {
    const result = await createRepoRequest({
      name: repoName,
      description: repoDesc,
      visibility: true
    })
    if(result.ok) {
      setShowForm(false)
      setRepoName('')
      setRepoDesc('')
    }
  }

  return (
    <ProtectedRoute redirectTo="/login">
    <div className="min-h-screen bg-gray-900 text-white p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Repositories</h1>
        <div className="flex gap-3">
          
            <a href="/learn"
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-medium"
          >
           Start Learning &#8594;
          </a>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + New Repository
          </button>
        </div>
      </div>

      {/* Create repo form */}
      {showForm && (
        <div className="bg-gray-800 p-6 rounded-xl mb-6">
          <h2 className="text-xl font-semibold mb-4">Create Repository</h2>
          <input
            type="text"
            value={repoName}
            onChange={(e) => setRepoName(e.target.value)}
            placeholder="Repository name"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            value={repoDesc}
            onChange={(e) => setRepoDesc(e.target.value)}
            placeholder="Description (optional)"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={createRepo}
            className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-medium"
          >
            Create
          </button>
        </div>
      )}

      {/* Repos list */}
      <div className="grid gap-4">
        {repos.map(repo => (
          <div
            key={repo._id}
            className="bg-gray-800 p-6 rounded-xl cursor-pointer hover:bg-gray-700"
            onClick={() => router.push(`/repos/${repo._id}`)}
          >
            <h2 className="text-xl font-semibold">{repo.name}</h2>
            <p className="text-gray-400 mt-1">{repo.description}</p>
            <p className="text-gray-500 text-sm mt-2">
              {repo.visibility ? '🌍 Public' : '🔒 Private'}
            </p>
          </div>
        ))}
      </div>

    </div>
    </ProtectedRoute>
  )
}