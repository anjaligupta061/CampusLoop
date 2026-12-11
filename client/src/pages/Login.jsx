import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'

const emptyForm = {
  email: '',
  password: '',
}

const inputClass =
  'mt-4 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md'

function Login() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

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
    if (form.email.trim() === '') {
      newErrors.email = 'Email is required'
    }
    if (form.password === '') {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    try {
      setLoading(true)
      const res = await api.post('/auth/login', form)
      login(res.data.token, res.data.user)
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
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
        Log in
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Welcome back to CampusLoop.
      </p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@college.edu"
          className={inputClass}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}

        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className={inputClass}
        />
        {errors.password && (
          <p className="mt-1 text-sm text-red-600">{errors.password}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 rounded-full bg-brand-600 px-6 py-3 font-medium text-white hover:bg-brand-700 disabled:opacity-60"
        >
          {loading ? 'Logging in...' : 'Log in'}
        </button>

        {serverError && (
          <p className="mt-4 text-sm text-red-600">{serverError}</p>
        )}
      </form>

      <p className="mt-6 text-sm text-gray-600 dark:text-gray-300">
        Don't have an account?{' '}
        <Link to="/register" className="font-medium text-brand-600 hover:underline">
          Register
        </Link>
      </p>
    </div>
  )
}

export default Login