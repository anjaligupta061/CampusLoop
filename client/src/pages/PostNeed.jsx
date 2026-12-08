import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/categories'

const emptyForm = {
  title: '',
  category: '',
  budget: '',
  duration: '',
  location: '',
}

function PostNeed() {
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
      newErrors.title = 'Please describe what you need'
    }
    if (form.category === '') {
      newErrors.category = 'Please select a category'
    }
    if (form.budget !== '' && Number(form.budget) <= 0) {
      newErrors.budget = 'Budget must be greater than 0, or leave it empty'
    }
    if (form.duration.trim() === '') {
      newErrors.duration = 'Required duration is needed (e.g. 2 days)'
    }
    if (form.location.trim() === '') {
      newErrors.location = 'Location is required'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      const need = {
        ...form,
        budget: form.budget === '' ? 0 : Number(form.budget),
        status: 'Open',
      }
      console.log(need)
      setSuccess(true)
      setForm(emptyForm)
    }
  }

  return (
    <div>
      <Link
        to="/need-board"
        className="text-sm font-medium text-brand-600 hover:underline dark:text-brand-500"
      >
        ← Back to Need Board
      </Link>
      <h1 className="mt-4 font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Post a Need
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Tell your campus what you are looking for.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="What do you need? (e.g. Scientific calculator)"
          className="mt-6 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title}</p>
        )}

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
          type="number"
          name="budget"
          value={form.budget}
          onChange={handleChange}
          placeholder="Budget in ₹ (optional)"
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.budget && (
          <p className="mt-1 text-sm text-red-600">{errors.budget}</p>
        )}

        <input
          type="text"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          placeholder="Required for how long? (e.g. 2 days)"
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.duration && (
          <p className="mt-1 text-sm text-red-600">{errors.duration}</p>
        )}

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Location (e.g. Hostel B)"
          className="mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
        />
        {errors.location && (
          <p className="mt-1 text-sm text-red-600">{errors.location}</p>
        )}

        <button
          type="submit"
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700"
        >
          Post need
        </button>

        {success && (
          <p className="mt-4 text-sm text-green-600 dark:text-green-400">
            Need posted! (Demo only. Nothing is saved until we build the backend.)
          </p>
        )}
      </form>
    </div>
  )
}

export default PostNeed