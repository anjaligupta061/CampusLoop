import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'
import RequestForm from '../components/RequestForm'

function ResourceDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        setLoading(true)
        setError('')
        setNotFound(false)
        const res = await api.get(`/listings/${id}`)
        if (!ignore) setListing(res.data.listing)
      } catch (err) {
        if (ignore) return
        if (err.response?.status === 404) {
          setNotFound(true)
        } else {
          setError('Could not load this listing. Try again.')
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [id])

  async function handleDelete() {
    if (!window.confirm('Delete this listing? This cannot be undone.')) return
    try {
      setDeleting(true)
      await api.delete(`/listings/${id}`)
      navigate('/marketplace')
    } catch (err) {
      setError(err.response?.data?.message || 'Could not delete the listing.')
      setDeleting(false)
    }
  }

  if (loading) {
    return <p className="text-gray-600 dark:text-gray-300">Loading listing...</p>
  }

  if (notFound || (!listing && !error)) {
    return (
      <div>
        <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
          Listing not found
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          This listing does not exist or may have been removed.
        </p>
        <Link to="/marketplace" className="mt-4 inline-block text-brand-600 hover:underline">
          Back to Marketplace
        </Link>
      </div>
    )
  }

  if (!listing) {
    return (
      <div>
        <p className="text-sm text-red-600">{error}</p>
        <Link to="/marketplace" className="mt-4 inline-block text-brand-600 hover:underline">
          Back to Marketplace
        </Link>
      </div>
    )
  }

  let priceText
  if (listing.price === 0) {
    priceText = 'Free'
  } else if (listing.type === 'Rent') {
    priceText = `₹${listing.price}/day`
  } else {
    priceText = `₹${listing.price}`
  }

  const userId = user?._id || user?.id
  const isOwner = Boolean(userId && listing.owner?._id === userId)

  return (
    <div>
      <Link to="/marketplace" className="text-sm font-medium text-brand-600 hover:underline">
        ← Back to Marketplace
      </Link>

      <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/10 dark:bg-night-card">
        {listing.images?.length > 0 ? (
          <div className="flex gap-2 overflow-x-auto bg-gray-100 p-2 dark:bg-white/5">
            {listing.images.map((src) => (
              <img
                key={src}
                src={src}
                alt={listing.title}
                className="h-64 w-auto rounded-xl object-cover"
              />
            ))}
          </div>
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center bg-gray-100 text-gray-400 dark:bg-white/5">
            No image
          </div>
        )}

        <div className="p-6">
          <span className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-700 dark:border-white/10 dark:text-gray-200">
            {listing.type}
          </span>
          <h1 className="mt-3 font-heading text-3xl font-bold text-gray-900 dark:text-white">
            {listing.title}
          </h1>
          <p className="mt-2 text-2xl font-semibold text-brand-600">{priceText}</p>

          {listing.description && (
            <p className="mt-4 text-gray-700 dark:text-gray-200">
              {listing.description}
            </p>
          )}

          <p className="mt-4 text-gray-600 dark:text-gray-300">Category: {listing.category}</p>
          <p className="text-gray-600 dark:text-gray-300">Condition: {listing.condition}</p>
          <p className="text-gray-600 dark:text-gray-300">Location: {listing.location}</p>
          <p className="text-gray-600 dark:text-gray-300">
            Listed by: {listing.owner?.name || 'Unknown'}
          </p>

          {isOwner && (
            <div className="mt-6">
              <Link
                to={`/edit-listing/${id}`}
                className="mr-3 inline-block rounded-full border border-brand-600 px-5 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50 dark:text-brand-100 dark:hover:bg-white/10"
              >
                Edit listing
              </Link>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="rounded-full border border-red-600 px-5 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60 dark:hover:bg-red-500/10"
              >
                {deleting ? 'Deleting...' : 'Delete listing'}
              </button>
            </div>
          )}

          <RequestForm listing={listing} isOwner={isOwner} />

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  )
}

export default ResourceDetails