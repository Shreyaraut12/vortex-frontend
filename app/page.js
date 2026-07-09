export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Vortex 🔨</h1>
      <p className="text-gray-400 text-lg mb-8">A Git-inspired version control system</p>
      <div className="flex gap-4">
        <a href="/login" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium">
          Login
        </a>
        <a href="/register" className="border border-gray-600 hover:border-gray-400 px-6 py-3 rounded-lg font-medium">
          Register
        </a>
      </div>
    </div>
  )
}