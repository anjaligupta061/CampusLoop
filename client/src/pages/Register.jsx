import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api'

const emptyForm = {
  name: '',
  email: '',
  password: '',
  college: '',
  location: '',
}

const inputClass =
  'mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md'

function Register() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setServerError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setServerError('')

    const newErrors = {}
    if (form.name.trim() === '') {
      newErrors.name = 'Name is required'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email'
    }
    if (form.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    try {
      setLoading(true)
      await api.post('/auth/register', form)
      navigate('/login')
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
        Create your account
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Join your campus on CampusLoop.
      </p>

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
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className={inputClass}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password (min 8 characters)"
          className={inputClass}
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password}</p>
        )}

        <input
          type="text"
          name="college"
          value={form.college}
          onChange={handleChange}
          placeholder="College (optional)"
          className={inputClass}
        />

        <input
          type="text"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Hostel / location (optional)"
          className={inputClass}
        />

        <button
          type="submit"
          disabled={loading}
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>

        {serverError && (
          <p className="mt-4 text-sm text-red-600">{serverError}</p>
        )}
      </form>

      <p className="mt-6 text-sm text-gray-600 dark:text-gray-300">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-brand-600 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  )
}

export default Register