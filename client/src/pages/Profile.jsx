import { useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from '../context/AuthContext'

const emptySections = [
  {
    title: 'My listings',
    message: 'Your listings will appear here once listings are connected to the backend.',
  },
  {
    title: 'Borrowing history',
    message: 'Items you borrow or rent will be tracked here after transactions are built.',
  },
]

const inputClass =
  'mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white'

function Profile() {
  const { user, updateUser } = useAuth()

  const [form, setForm] = useState({ name: '', college: '', location: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        college: user.college || '',
        location: user.location || '',
      })
    }
  }, [user])

  if (!user) return null

  const initial = user.name.charAt(0).toUpperCase()

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setServerError('')
    setSuccess(false)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')
    setSuccess(false)

    const newErrors = {}
    if (form.name.trim() === '') {
      newErrors.name = 'Name is required'
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    try {
      setLoading(true)
      const res = await api.put('/users/me', form)
      updateUser(res.data.user)
      setSuccess(true)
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
        Profile
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Your student details on CampusLoop.
      </p>

      <div className="mt-6 flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-night-card md:max-w-lg">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
          {initial}
        </div>
        <div>
          <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white">
            {user.name}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">{user.email}</p>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
            {user.college || 'College not set'} · {user.location || 'Location not set'}
          </p>
        </div>
      </div>

      <section className="mt-8 md:max-w-lg">
        <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white">
          Edit profile
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full name"
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}

          <input
            type="email"
            value={user.email}
            disabled
            className={`${inputClass} cursor-not-allowed opacity-60`}
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            Email cannot be changed.
          </p>

          <input
            type="text"
            name="college"
            value={form.college}
            onChange={handleChange}
            placeholder="College"
            className={inputClass}
          />

          <input
            type="text"
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Hostel / location"
            className={inputClass}
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {loading ? 'Saving...' : 'Save changes'}
          </button>

          {success && (
            <p className="mt-4 text-sm text-green-600 dark:text-green-400">
              Profile updated.
            </p>
          )}
          {serverError && (
            <p className="mt-4 text-sm text-red-600">{serverError}</p>
          )}
        </form>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {emptySections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-dashed border-gray-300 bg-white p-5 dark:border-white/20 dark:bg-night-card"
          >
            <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
              {section.title}
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              {section.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Profile