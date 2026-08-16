'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { GitAddVisualizer } from '@/components/visualizer/GitAddVisualizer'

export default function VisualizerPreview() {
  return (
    <ProtectedRoute redirectTo="/register">
      <div
        className="min-h-screen text-white flex flex-col"
        style={{
          background:
            'radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.5) 0%, rgba(139, 92, 246, 0.15) 40%, transparent 70%), #0a0a0a',
        }}
      >
        <div className="flex justify-between items-center px-8 py-5 border-b border-white/5">
          <a href="/" className="flex items-center gap-2">
            <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12" />
            <span className="text-sm font-semibold">Vortex</span>
          </a>
          <div className="flex items-center gap-2 text-xs bg-indigo-400/10 border border-indigo-400/20 text-indigo-300 px-3 py-1.5 rounded-full font-mono">
            $ git add
          </div>
        </div>

        <div className="flex-1 max-w-4xl mx-auto w-full px-8 py-10">
          <h1 className="text-2xl font-bold mb-2">Git Visualizer — Staging</h1>
          <p className="text-gray-400 text-sm mb-8">
            Preview of the Working Directory → Staging Area interaction, built for Mission 3.
          </p>
          <GitAddVisualizer />
        </div>
      </div>
    </ProtectedRoute>
  )
}
