import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import api from '../api'
import { categories } from '../data/categories'
import { useAuth } from '../context/AuthContext'

const fieldClass =
  'mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md'

function EditListing() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [forbidden, setForbidden] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        const res = await api.get(`/listings/${id}`)
        if (ignore) return
        const l = res.data.listing
        const userId = user?._id || user?.id
        if (l.owner?._id !== userId) {
          setForbidden(true)
          return
        }
        setForm({
          title: l.title,
          description: l.description || '',
          type: l.type,
          category: l.category,
          price: l.price > 0 ? String(l.price) : '',
          condition: l.condition,
          location: l.location,
        })
      } catch (err) {
        if (!ignore) setNotFound(true)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    if (user) load()
    return () => {
      ignore = true
    }
  }, [id, user])

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setServerError('')
    if (name === 'type') {
      setErrors({ ...errors, type: '', price: '' })
    } else {
      setErrors({ ...errors, [name]: '' })
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')

    const newErrors = {}
    if (form.title.trim() === '') newErrors.title = 'Title is required'
    if (form.category === '') newErrors.category = 'Please select a category'
    if (form.condition === '') newErrors.condition = 'Please select a condition'
    if (form.location.trim() === '') newErrors.location = 'Location is required'
    if (form.type === 'Sell' || form.type === 'Rent') {
      if (form.price === '' || Number(form.price) <= 0) {
        newErrors.price = 'Enter a price greater than 0'
      }
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const body = {
      ...form,
      price:
        form.type === 'Sell' || form.type === 'Rent' ? Number(form.price) : 0,
    }

    try {
      setSaving(true)
      await api.put(`/listings/${id}`, body)
      navigate(`/marketplace/${id}`)
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Could not save changes. Try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <p className="text-gray-600 dark:text-gray-300">Loading...</p>
  }

  if (notFound || forbidden || !form) {
    return (
      <div>
        <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
          {forbidden ? 'Not allowed' : 'Listing not found'}
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          {forbidden
            ? 'You can only edit your own listings.'
            : 'This listing does not exist or may have been removed.'}
        </p>
        <Link to="/marketplace" className="mt-4 inline-block text-brand-600 hover:underline">
          Back to Marketplace
        </Link>
      </div>
    )
  }

  return (
    <div>
      <Link
        to={`/marketplace/${id}`}
        className="text-sm font-medium text-brand-600 hover:underline"
      >
        ← Back to listing
      </Link>
      <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Edit Listing
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Photos cannot be changed yet.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Listing title"
          className={fieldClass}
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description (optional)"
          rows={3}
          maxLength={1000}
          className={fieldClass}
        />

        <select name="type" value={form.type} onChange={handleChange} className={fieldClass}>
          <option value="Sell">Sell</option>
          <option value="Rent">Rent</option>
          <option value="Lend">Lend</option>
          <option value="Giveaway">Giveaway</option>
        </select>

        <select name="category" value={form.category} onChange={handleChange} className={fieldClass}>
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}

        {(form.type === 'Sell' || form.type === 'Rent') && (
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder={form.type === 'Rent' ? 'Price per day (₹)' : 'Price (₹)'}
            className={fieldClass}
          />
        )}
        {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}

        <select name="condition" value={form.condition} onChange={handleChange} className={fieldClass}>
          <option value="">Select condition</option>
          <option value="Like new">Like new</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </select>
        {errors.condition && <p className="mt-1 text-sm text-red-600">{errors.condition}</p>}

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location (e.g. Hostel A)"
          className={fieldClass}
        />
        {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}

        <button
          type="submit"
          disabled={saving}
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save changes'}
        </button>

        {serverError && <p className="mt-4 text-sm text-red-600">{serverError}</p>}
      </form>
    </div>
  )
}

export default EditListing