import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import logo from '../assets/logo.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/marketplace', label: 'Marketplace' },
  { to: '/lost-found', label: 'Lost & Found' },
  { to: '/need-board', label: 'Need Board' },
  { to: '/messages', label: 'Messages' },
  { to: '/profile', label: 'Profile' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="border-b border-brand-100 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-night-card/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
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
        <ThemeToggle />
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl text-gray-700 dark:text-gray-200 md:hidden"
        >
          {isOpen ? '✕' : '☰'}
        </button>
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
        </ul>
      )}
    </header>
  )
}

export default Navbar