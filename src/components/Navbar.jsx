import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/dashboard', label: 'All Jobs' },
  { to: '/kanban', label: 'Kanban' },
  { to: '/stats', label: 'Stats' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const { pathname } = useLocation()

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-bold text-brand text-lg tracking-tight">JobTracker</span>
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
            to="/jobs/new"
            className="bg-brand text-white text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-brand-dark transition-colors"
          >
            + Add Job
          </Link>
          <span className="text-sm text-gray-500 hidden sm:block">{user?.username}</span>
          <button
            onClick={logout}
            className="text-sm text-gray-400 hover:text-gray-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
