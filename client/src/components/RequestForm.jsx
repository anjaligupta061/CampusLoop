import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'

const buttonLabels = {
  Sell: 'Request to buy',
  Rent: 'Request to rent',
  Lend: 'Request to borrow',
  Giveaway: 'Request this item',
}

function tomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

const fieldClass =
  'mt-3 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md'

function RequestForm({ listing, isOwner }) {
  const { user } = useAuth()
  const [message, setMessage] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [dateError, setDateError] = useState('')
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  if (isOwner) return null

  const needsDate = listing.type === 'Rent' || listing.type === 'Lend'

  if (listing.status !== 'Available') {
    return (
      <p className="mt-6 text-sm text-gray-600 dark:text-gray-300">
        This listing is not available right now.
      </p>
    )
  }

  if (!user) {
    return (
      <p className="mt-6 text-sm text-gray-600 dark:text-gray-300">
        <Link to="/login" className="font-medium text-brand-600 hover:underline">
          Log in
        </Link>{' '}
        to send a request.
      </p>
    )
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')
    setDateError('')

    if (needsDate && dueDate === '') {
      setDateError('Please choose a return date')
      return
    }

    try {
      setLoading(true)
      await api.post('/requests', {
        listingId: listing._id,
        message,
        dueDate: needsDate ? dueDate : undefined,
      })
      setSuccess(true)
      setMessage('')
      setDueDate('')
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Could not send the request. Try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 border-t border-gray-200 pt-6 dark:border-white/10"
    >
      <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
        {buttonLabels[listing.type]}
      </h2>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
        The owner will review your request. Payments are not handled on
        CampusLoop.
      </p>

      <textarea
        value={message}
        onChange={(e) => {
          setMessage(e.target.value)
          setServerError('')
          setSuccess(false)
        }}
        placeholder="Message to the owner (optional)"
        rows={3}
        maxLength={300}
        className={fieldClass}
      />

      {needsDate && (
        <>
          <label className="mt-3 block text-sm text-gray-600 dark:text-gray-300">
            Return date
          </label>
          <input
            type="date"
            min={tomorrow()}
            value={dueDate}
            onChange={(e) => {
              setDueDate(e.target.value)
              setDateError('')
              setServerError('')
            }}
            className={fieldClass}
          />
          {dateError && <p className="mt-1 text-sm text-red-600">{dateError}</p>}
        </>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-4 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
      >
        {loading ? 'Sending...' : buttonLabels[listing.type]}
      </button>

      {success && (
        <p className="mt-4 text-sm text-green-600 dark:text-green-400">
          Request sent! The owner will see it once the requests inbox is built.
        </p>
      )}
      {serverError && <p className="mt-4 text-sm text-red-600">{serverError}</p>}
    </form>
  )
}

export default RequestForm