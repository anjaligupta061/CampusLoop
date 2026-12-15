import { useState } from 'react'
import api from '../api'
import { categories } from '../data/categories'

const emptyForm = {
  title: '',
  description: '',
  type: 'Sell',
  category: '',
  price: '',
  condition: '',
  location: '',
}

const fieldClass =
  'mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md'

function CreateListing() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const [files, setFiles] = useState([])
  const [fileKey, setFileKey] = useState(0)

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

  function handleFiles(e) {
    const chosen = Array.from(e.target.files)
    setServerError('')

    if (chosen.length > 3) {
      setErrors({ ...errors, images: 'You can upload at most 3 images' })
      setFiles([])
      setFileKey(fileKey + 1)
      return
    }
    if (chosen.some((f) => f.size > 5 * 1024 * 1024)) {
      setErrors({ ...errors, images: 'Each image must be under 5 MB' })
      setFiles([])
      setFileKey(fileKey + 1)
      return
    }
    setErrors({ ...errors, images: '' })
    setFiles(chosen)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSuccess(false)
    setServerError('')

    const newErrors = {}
    if (form.title.trim() === '') {
      newErrors.title = 'Title is required'
    }
    if (form.category === '') {
      newErrors.category = 'Please select a category'
    }
    if (form.condition === '') {
      newErrors.condition = 'Please select a condition'
    }
    if (form.location.trim() === '') {
      newErrors.location = 'Location is required'
    }
    if (form.type === 'Sell' || form.type === 'Rent') {
      if (form.price === '' || Number(form.price) <= 0) {
        newErrors.price = 'Enter a price greater than 0'
      }
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const listing = {
      ...form,
      price:
        form.type === 'Sell' || form.type === 'Rent' ? Number(form.price) : 0,
    }

    try {
      setLoading(true)
      const data = new FormData()
      Object.entries(listing).forEach(([key, value]) => data.append(key, value))
      files.forEach((file) => data.append('images', file))
      await api.post('/listings', data)
      setSuccess(true)
      setForm(emptyForm)
      setFiles([])
      setFileKey(fileKey + 1)
    } catch (err) {
      setServerError(
        err.response?.data?.message || 'Could not reach the server. Try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Create Listing
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Share something with your campus.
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
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description (optional)"
          rows={3}
          maxLength={1000}
          className={fieldClass}
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className={fieldClass}
        >
          <option value="Sell">Sell</option>
          <option value="Rent">Rent</option>
          <option value="Lend">Lend</option>
          <option value="Giveaway">Giveaway</option>
        </select>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className={fieldClass}
        >
          <option value="">Select category</option>
          {categories.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p className="mt-1 text-sm text-red-600">{errors.category}</p>
        )}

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
        {errors.price && (
          <p className="mt-1 text-sm text-red-600">{errors.price}</p>
        )}

        <select
          name="condition"
          value={form.condition}
          onChange={handleChange}
          className={fieldClass}
        >
          <option value="">Select condition</option>
          <option value="Like new">Like new</option>
          <option value="Excellent">Excellent</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </select>
        {errors.condition && (
          <p className="mt-1 text-sm text-red-600">{errors.condition}</p>
        )}

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location (e.g. Hostel A)"
          className={fieldClass}
        />
        {errors.location && (
          <p className="mt-1 text-sm text-red-600">{errors.location}</p>
        )}

        <input
          key={fileKey}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFiles}
          className="mt-4 block w-full text-sm text-gray-600 dark:text-gray-300 md:max-w-md"
        />
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Optional. Up to 3 images (JPG, PNG, WEBP), 5 MB each.
        </p>
        {errors.images && (
          <p className="mt-1 text-sm text-red-600">{errors.images}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? 'Publishing...' : 'Publish listing'}
        </button>

        {success && (
          <p className="mt-4 text-sm text-green-600 dark:text-green-400">
            Listing saved! (It will show up in the Marketplace once we connect
            the Marketplace to the backend.)
          </p>
        )}
        {serverError && (
          <p className="mt-4 text-sm text-red-600">{serverError}</p>
        )}
      </form>
    </div>
  )
}

export default CreateListing