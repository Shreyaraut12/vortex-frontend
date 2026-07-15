'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleRegister = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('https://vortex-backend-w9xr.onrender.com/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
      })
      const data = await response.json()
      if(!response.ok) {
        setError(data.message)
        return
      }
      localStorage.setItem('token', data.token)
      const level = localStorage.getItem('selectedLevel') || 'beginner'
      router.push(`/learn/${level}`)
    } catch(err) {
      setError('Something went wrong!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen text-white flex flex-col"
      style={{
        background: 'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a'
      }}
    >
      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-5 border-b border-white/5">
        <a href="/" className="flex items-center gap-2">
          <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12"/>
          <span className="text-sm font-semibold">Vortex</span>
        </a>
        <a href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
          Sign in
        </a>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold mb-1">Create your account</h1>
          <p className="text-gray-400 text-sm mb-8">
            Start learning Git the right way
          </p>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-5 text-sm">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="text-xs text-gray-400 mb-1.5 block uppercase tracking-wider">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="shreya123"
              className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="mb-4">
            <label className="text-xs text-gray-400 mb-1.5 block uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="mb-6">
            <label className="text-xs text-gray-400 mb-1.5 block uppercase tracking-wider">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password"
              className="w-full bg-white/5 border border-white/10 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-800 text-white py-3 rounded-lg text-sm font-medium transition-colors"
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>

          <p className="text-gray-500 text-sm text-center mt-6">
            Already have an account?{' '}
            <a href="/login" className="text-indigo-400 hover:text-indigo-300 transition-colors">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}