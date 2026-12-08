import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lostFoundReports } from '../data/lostFound'

const types = ['All', 'Lost', 'Found']

const statusStyles = {
  Open: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
  Resolved: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  Returned: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
}

function LostFound() {
  const [selectedType, setSelectedType] = useState('All')
  const [search, setSearch] = useState('')

  const filteredReports = lostFoundReports.filter(
    (report) =>
      (selectedType === 'All' || report.type === selectedType) &&
      report.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
            Lost & Found
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Browse lost and found items on campus.
          </p>
        </div>
        <Link
          to="/report-lost-found"
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          + Report Item
        </Link>
      </div>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search lost & found items"
        className="mt-6 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
      />

      <div className="mt-4 flex gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(t)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              selectedType === t
                ? 'bg-brand-600 text-white'
                : 'bg-gray-100 text-gray-700 dark:bg-night-card dark:text-gray-300'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filteredReports.length === 0 ? (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          No reports found.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-night-card"
            >
              <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
                {report.title}
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {report.type} · {report.category}
              </p>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {report.location}
              </p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {report.date}
              </p>
              <span
                className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${statusStyles[report.status]}`}
              >
                {report.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LostFound