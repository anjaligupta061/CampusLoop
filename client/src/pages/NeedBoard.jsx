import { useState } from 'react'
import { Link } from 'react-router-dom'
import { needs } from '../data/needs'

const statusStyles = {
  Open: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
  Fulfilled: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
}

function NeedBoard() {
  const [search, setSearch] = useState('')

  const filteredNeeds = needs.filter((need) =>
    need.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
            Need Board
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Post what you need, and let your campus help.
          </p>
        </div>
        <Link
          to="/post-need"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          + Post Need
        </Link>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search needs"
        className="mt-6 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
      />

      {filteredNeeds.length === 0 ? (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          No needs found.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNeeds.map((need) => (
            <div
              key={need.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-night-card"
            >
              <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
                {need.title}
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {need.category} · {need.duration}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {need.location}
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {need.budget > 0 ? `Budget: ₹${need.budget}` : 'Budget not set'}
              </p>
              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${statusStyles[need.status]}`}
              >
                {need.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NeedBoard