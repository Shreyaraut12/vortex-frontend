'use client'
import { useCallback, useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useAuth } from '@/hooks/useAuth'
import * as commitApi from '@/lib/api/commit'
import * as aiApi from '@/lib/api/ai'

export default function RepoPage() {
  const [commits, setCommits] = useState([])
  const [repoName, setRepoName] = useState('')
  const { id } = useParams()
  const router = useRouter()
  const { token } = useAuth()
  const [showCommitForm, setShowCommitForm] = useState(false)
const [commitMessage, setCommitMessage] = useState('')
const [commitFiles, setCommitFiles] = useState('')
const [aiSuggestion, setAiSuggestion] = useState('')
const [aiExplanation, setAiExplanation] = useState('')
const [aiLoading, setAiLoading] = useState(false)

  const fetchCommits = useCallback(async () => {
    const result = await commitApi.listCommits(id)
    if(result.ok) {
      setCommits(result.data.commits)
    }
  }, [id])

  useEffect(() => {
    if(!token) return
    fetchCommits()
  }, [token, fetchCommits])

  const createCommit = async () => {
  const filesArray = commitFiles.split(',').map(f => f.trim())

  const result = await commitApi.createCommit({
    message: commitMessage,
    repoId: id,
    files: filesArray
  })

  if(result.ok) {
    setShowCommitForm(false)
    setCommitMessage('')
    setCommitFiles('')
    fetchCommits()  // refresh!!
  }
}

const generateCommitMessage = async () => {
    if(!commitFiles) return

    setAiLoading(true)
    const filesArray = commitFiles.split(',').map(f => f.trim())

    const result = await aiApi.generateCommitMessage(filesArray)

    setAiSuggestion(result.data.message)
    setAiExplanation(result.data.explanation)
    setCommitMessage(result.data.message)
    setAiLoading(false)
}

  return (
    <ProtectedRoute redirectTo="/login">
    <div className="min-h-screen bg-gray-900 text-white p-8">

      {/* Back button */}
      <button
        onClick={() => router.push('/dashboard')}
        className="text-gray-400 hover:text-white mb-6 flex items-center gap-2"
      >
        ← Back to Dashboard
      </button>

      <div className="flex justify-between items-center mb-8">
  <h1 className="text-3xl font-bold">Commit History</h1>
  <button
    onClick={() => setShowCommitForm(!showCommitForm)}
    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
  >
    + New Commit
  </button>
</div>

   {showCommitForm && (
  <div className="bg-gray-800 p-6 rounded-xl mb-6">
    <h2 className="text-xl font-semibold mb-4">Create Commit</h2>
    
    <input
      type="text"
      value={commitMessage}
      onChange={(e) => setCommitMessage(e.target.value)}
      placeholder="Commit message..."
      className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    
    <input
      type="text"
      value={commitFiles}
      onChange={(e) => setCommitFiles(e.target.value)}
      placeholder="Files changed (comma separated: index.js, app.js)"
      className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    <button
      onClick={createCommit}
      className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg font-medium"
    >
      Commit
    </button>

    {/* AI Generate button */}
<button
    onClick={generateCommitMessage}
    disabled={aiLoading || !commitFiles}
    className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 px-4 py-2 rounded-lg text-sm font-medium mb-3"
>
    {aiLoading ? '🤖 Generating...' : '✨ Generate with AI'}
</button>

{/* Show AI explanation */}
{aiExplanation && (
    <div className="bg-purple-500/20 border border-purple-500 text-purple-300 px-4 py-3 rounded-lg mb-3 text-sm">
        💡 {aiExplanation}
    </div>
)} 
  </div>
)}

    
      {commits.length === 0 ? (
        <p className="text-gray-400">No commits yet!!</p>
      ) : (
        <div className="flex flex-col gap-4">
          {commits.map((commit, index) => (
            <div key={commit._id} className="bg-gray-800 p-6 rounded-xl border-l-4 border-blue-500">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-lg font-semibold">{commit.message}</h2>
                  <p className="text-gray-400 text-sm mt-1">
                    {commit.files.length} files changed
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-blue-400 font-mono text-sm">
                    {commit.hash.substring(0, 7)}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(commit.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              {commit.parentCommit ? (
                <p className="text-gray-600 text-xs mt-2">
                  Parent: {commit.parentCommit.toString().substring(0, 7)}
                </p>
              ) : (
                <p className="text-green-500 text-xs mt-2">
                  🌱 Initial commit
                </p>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
    </ProtectedRoute>
  )
}