import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import logo from '../assets/logo.png'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/lost-found', label: 'Lost & Found' },
  { to: '/need-board', label: 'Need Board' },
  { to: '/messages', label: 'Messages' },
  { to: '/profile', label: 'Profile' },
  { to: '/requests', label: 'Requests' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    setIsOpen(false)
    navigate('/login')
  }

  return (
    <header className="border-b border-brand-100 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-night-card/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-1.25 font-heading text-xl font-bold text-brand-600">
          <img src={logo} alt="CampusLoop logo" className="h-5 w-auto" />
          CampusLoop
        </Link>

        <ul className="hidden gap-6 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? 'font-semibold text-brand-600'
                    : 'text-gray-600 hover:text-brand-600 dark:text-gray-300'
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {!loading && user && (
            <div className="hidden items-center gap-3 md:flex">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="rounded-full border border-brand-600 px-4 py-1.5 text-sm font-medium text-brand-600 hover:bg-brand-50 dark:text-brand-100 dark:hover:bg-white/10"
              >
                Log out
              </button>
            </div>
          )}
          {!loading && !user && (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/login"
                className="text-sm font-medium text-gray-700 hover:text-brand-600 dark:text-gray-200"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-brand-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-brand-700"
              >
                Register
              </Link>
            </div>
          )}
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-gray-700 dark:text-gray-200 md:hidden"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {isOpen && (
        <ul className="flex flex-col gap-3 border-t border-brand-100 bg-white px-4 py-3 dark:border-white/10 dark:bg-night-card md:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? 'font-semibold text-brand-600'
                    : 'text-gray-600 dark:text-gray-300'
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {!loading && user && (
            <li className="border-t border-brand-100 pt-3 dark:border-white/10">
              <p className="text-sm text-gray-700 dark:text-gray-200">{user.name}</p>
              <button
                onClick={handleLogout}
                className="mt-2 text-sm font-medium text-brand-600 dark:text-brand-100"
              >
                Log out
              </button>
            </li>
          )}
          {!loading && !user && (
            <li className="flex gap-4 border-t border-brand-100 pt-3 dark:border-white/10">
              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-gray-700 dark:text-gray-200"
              >
                Log in
              </NavLink>
              <NavLink
                to="/register"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-brand-600"
              >
                Register
              </NavLink>
            </li>
          )}
        </ul>
      )}
    </header>
  )
}

export default Navbar