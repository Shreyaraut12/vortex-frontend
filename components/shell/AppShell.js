'use client'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/learn', label: 'Learn' },
  { href: '/workspaces', label: 'Workspaces' },
]

export function AppShell() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const initial = (user?.username?.[0] ?? '?').toUpperCase()

  const handleLogout = () => {
    setMenuOpen(false)
    setMobileOpen(false)
    logout()
    router.push('/login')
  }

  const isActive = (href) => pathname === href || pathname?.startsWith(`${href}/`)

  return (
    <header
      className="sticky top-0 z-40 border-b border-indigo-500/10 backdrop-blur-xl"
      style={{
        background:
          'linear-gradient(180deg, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.08) 60%, rgba(10, 10, 10, 0.4) 100%)',
      }}
    >
      <div className="flex items-center justify-between px-4 sm:px-8 py-3.5">
        <div className="flex items-center gap-6">
          <a href="/dashboard" className="flex items-center gap-2 shrink-0">
            <div className="w-5 h-5 bg-blue-500 rounded-sm rotate-12" />
            <span className="text-sm font-semibold">Vortex</span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  isActive(item.href)
                    ? 'bg-indigo-500/10 border border-indigo-400/20 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-indigo-500/10'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-lg border border-indigo-500/20 flex items-center justify-center text-gray-300 hover:border-indigo-400/40 transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="relative">
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-xs font-semibold text-indigo-300 hover:border-indigo-400/60 transition-colors"
              aria-label="Account menu"
              aria-expanded={menuOpen}
            >
              {initial}
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-indigo-500/20 bg-[#100f1a]/95 backdrop-blur-xl shadow-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-indigo-500/10">
                  <p className="text-sm font-medium truncate">{user?.username ?? 'Loading…'}</p>
                </div>
                <a
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm text-gray-300 hover:bg-indigo-500/10 transition-colors"
                >
                  View profile
                </a>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:bg-indigo-500/10 transition-colors"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-indigo-500/10 px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive(item.href)
                  ? 'bg-indigo-500/10 border border-indigo-400/20 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-indigo-500/10'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
