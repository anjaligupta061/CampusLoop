import { useState } from 'react'
import { categories } from '../data/categories'
import { Link } from 'react-router-dom'

const emptyForm = {
  title: '',
  type: 'Lost',
  category: '',
  location: '',
  date: '',
}

function ReportLostFound() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSuccess(false)

    const newErrors = {}
    if (form.title.trim() === '') {
      newErrors.title = 'Item name is required'
    }
    if (form.category === '') {
      newErrors.category = 'Please select a category'
    }
    if (form.location.trim() === '') {
      newErrors.location = 'Location is required'
    }
    if (form.date === '') {
      newErrors.date = 'Please select a date'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      const report = { ...form, status: 'Open' }
      console.log(report)
      setSuccess(true)
      setForm(emptyForm)
    }
  }

  return (
    <div>
      <Link
        to="/lost-found"
        className="text-sm font-medium text-brand-600 hover:underline dark:text-brand-500"
      >
        ← Back to Lost & Found
      </Link>
      <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Report an Item
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Report something you lost or found on campus.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Item name (e.g. Black Calculator)"
          className="mt-6 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        >
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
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

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location (e.g. Library, 2nd floor)"
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.location && (
          <p className="mt-1 text-sm text-red-600">{errors.location}</p>
        )}

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.date && (
          <p className="mt-1 text-sm text-red-600">{errors.date}</p>
        )}

        <button
          type="submit"
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
        >
          Submit report
        </button>

        {success && (
          <p className="mt-4 text-sm text-green-600 dark:text-green-400">
            Report submitted! (Demo only. Nothing is saved until we build the backend.)
          </p>
        )}
      </form>
    </div>
  )
}

export default ReportLostFound