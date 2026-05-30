import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar({ demoMode = false }) {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const basePath = demoMode ? '/demo' : ''
  const links = [
    { to: `${basePath}/dashboard`, label: 'All Jobs' },
    { to: `${basePath}/kanban`, label: 'Kanban' },
    { to: `${basePath}/stats`, label: 'Stats' },
  ]

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="font-bold text-brand text-lg tracking-tight">JobTracker</span>
            {demoMode && (
              <span className="text-[11px] uppercase tracking-[0.25em] text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-2 py-1">
                Live Demo
              </span>
            )}
          </div>
          <div className="flex gap-1">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors
                  ${pathname === link.to
                    ? 'bg-brand-light text-brand'
                    : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`${basePath}/jobs/new`}
            className="bg-brand text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-brand-dark transition-colors"
          >
            + Add Job
          </Link>
          {demoMode ? (
            <Link
              to="/login"
              className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              App Login
            </Link>
          ) : (
            <>
              <span className="text-sm text-gray-500 hidden sm:block">{user?.username}</span>
              <button
                onClick={logout}
                className="text-sm text-gray-400 hover:text-gray-700 transition-colors"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
