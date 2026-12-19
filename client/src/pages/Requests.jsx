import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

const statusStyles = {
  Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-300',
  Approved: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
  Rejected: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  Cancelled: 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300',
}

const tabs = [
  { key: 'incoming', label: 'Incoming' },
  { key: 'mine', label: 'My requests' },
]

function formatDate(value) {
  return new Date(value).toLocaleDateString()
}

function Requests() {
  const [tab, setTab] = useState('incoming')
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState('')

  const load = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const res = await api.get(`/requests/${tab}`)
      setRequests(res.data.requests)
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load requests.')
    } finally {
      setLoading(false)
    }
  }, [tab])

  useEffect(() => {
    load()
  }, [load])

  async function act(id, action) {
    try {
      setBusyId(id)
      setError('')
      await api.patch(`/requests/${id}/${action}`)
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed. Try again.')
    } finally {
      setBusyId('')
    }
  }

  const incoming = tab === 'incoming'

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Requests
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Manage requests for your listings and track the ones you sent.
      </p>

      <div className="mt-6 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={
              tab === t.key
                ? 'rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white'
                : 'rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 dark:border-white/10 dark:bg-night-card dark:text-gray-200'
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {loading && (
        <p className="mt-6 text-gray-600 dark:text-gray-300">Loading...</p>
      )}

      {!loading && requests.length === 0 && (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          {incoming
            ? 'No one has requested your listings yet.'
            : 'You have not sent any requests yet.'}
        </p>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {requests.map((r) => (
          <div
            key={r._id}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-night-card"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
                {r.listing ? (
                  <Link
                    to={`/marketplace/${r.listing._id}`}
                    className="hover:text-brand-600"
                  >
                    {r.listing.title}
                  </Link>
                ) : (
                  'Listing removed'
                )}
              </h2>
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${statusStyles[r.status]}`}
              >
                {r.status}
              </span>
            </div>

            <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
              {r.listing?.type} ·{' '}
              {incoming
                ? `From ${r.requester?.name || 'Unknown'}`
                : `To ${r.owner?.name || 'Unknown'}`}
            </p>
            {r.message && (
              <p className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                "{r.message}"
              </p>
            )}
            {r.dueDate && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                Return by: {formatDate(r.dueDate)}
              </p>
            )}
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Sent {formatDate(r.createdAt)}
            </p>

            {r.status === 'Pending' && (
              <div className="mt-4 flex gap-3">
                {incoming ? (
                  <>
                    <button
                      onClick={() => act(r._id, 'approve')}
                      disabled={busyId === r._id}
                      className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-60"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => act(r._id, 'reject')}
                      disabled={busyId === r._id}
                      className="rounded-full border border-red-600 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60 dark:hover:bg-red-500/10"
                    >
                      Reject
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => act(r._id, 'cancel')}
                    disabled={busyId === r._id}
                    className="rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-60 dark:border-white/20 dark:text-gray-200 dark:hover:bg-white/10"
                  >
                    Cancel request
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Requests