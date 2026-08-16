'use client'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { AppShell } from '@/components/shell/AppShell'
import { LEARNING_LEVELS } from '@/constants/curriculum'

export default function Learn() {
  const router = useRouter()
  const { token } = useAuth()

  const levels = LEARNING_LEVELS

  const chooseLevel = (level) => {
    if (!level.available) return
    if (token) {
      router.push(level.missionsRoute)
    } else {
      localStorage.setItem('selectedLevel', level.id)
      router.push('/register')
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
      {token ? (
        <AppShell />
      ) : (
        <div className="flex justify-between items-center px-8 py-5 border-b border-white/5">
          <a href="/" className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12"/>
            <span className="text-sm font-semibold">Vortex</span>
          </a>
          <div className="flex items-center gap-4">
            <a href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">
              Sign in
            </a>
            <a href="/register" className="text-sm bg-white text-black px-4 py-1.5 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Get started
            </a>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full px-8 py-8">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-3 tracking-tight">
            Where do you stand?
          </h1>
          <p className="text-gray-400 text-lg">
            Pick your level and start learning Git by doing.
          </p>
        </div>

        {/* Level cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {levels.map(level => (
            <div
              key={level.id}
              onClick={() => chooseLevel(level)}
              className={`rounded-2xl p-6 border transition-all relative
                ${level.available
                  ? 'border-indigo-500/30 bg-indigo-500/5 hover:border-indigo-500/50 hover:bg-indigo-500/10 cursor-pointer'
                  : 'border-white/5 bg-white/2 opacity-50 cursor-not-allowed'
                }`}
            >
              {!level.available && (
                <div className="absolute top-4 right-4 text-xs bg-white/8 border border-white/10 px-2.5 py-1 rounded-full text-gray-500">
                  Coming soon
                </div>
              )}

              <div className="font-mono text-xs text-indigo-400 bg-indigo-400/10 border border-indigo-400/20 px-3 py-1.5 rounded-lg inline-block mb-5">
                $ {level.command}
              </div>

              <h2 className="text-2xl font-bold mb-2">{level.name}</h2>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                {level.desc}
              </p>

              <div className="space-y-2 mb-6">
                {level.topics.map(topic => (
                  <div key={topic} className="flex items-center gap-2 text-sm text-gray-400">
                    <div className={`w-1 h-1 rounded-full ${level.available ? 'bg-indigo-400' : 'bg-gray-600'}`}/>
                    {topic}
                  </div>
                ))}
              </div>

              {level.available && (
                <button className="w-full bg-indigo-600 hover:bg-indigo-500 py-2.5 rounded-lg text-sm font-medium transition-colors">
                  Start Learning
                </button>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 text-xs mt-8">
          More levels coming soon. Built in public on{' '}
          
            <a href="https://github.com/Shreyaraut12/vortex-backend"
            className="text-gray-500 hover:text-gray-300 transition-colors"
          >
            GitHub
          </a>
        </p>

      </div>
    </div>
  )
}