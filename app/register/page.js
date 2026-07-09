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

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch('https://vortex-backend-w9xr.onrender.com/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({username, email, password })
      })

      const data = await response.json()

      if(!response.ok) {
        setError(data.message)
        return
      }

      // save token to localStorage
      localStorage.setItem('token', data.token)
      
      // redirect to dashboard
      router.push('/login')

    } catch(err) {
      setError('Something went wrong!!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-xl w-full max-w-md">
        
        {/* Header */}
        <h1 className="text-2xl font-bold text-white mb-2">
          Register to Vortex
        </h1>
        <p className="text-gray-400 mb-6">
          Welcome!!
        </p>

        {/* Error message */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="mb-4">
  <label className="text-gray-400 text-sm mb-2 block">
    Username
  </label>
  <input
    type="text"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    placeholder="shreya123"
    className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>

        {/* Email input */}
        <div className="mb-4">
          <label className="text-gray-400 text-sm mb-2 block">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="shreya@gmail.com"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password input */}
        <div className="mb-6">
          <label className="text-gray-400 text-sm mb-2 block">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* signup button */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white py-3 rounded-lg font-medium transition-colors"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>

        {/* Register link */}
        <p className="text-gray-400 text-center mt-4">
  Already have an account?{' '}
  <a href="/login" className="text-blue-400 hover:text-blue-300">
    Login
  </a>
</p>

      </div>
    </div>
  )
}