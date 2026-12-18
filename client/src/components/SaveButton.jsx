import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'
import { useAuth } from '../context/AuthContext'

function SaveButton({ id }) {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  const isSaved = Boolean(user?.savedListings?.includes(id))

  async function handleClick() {
    if (!user) {
      navigate('/login')
      return
    }
    if (busy) return

    try {
      setBusy(true)
      const res = isSaved
        ? await api.delete(`/users/me/saved/${id}`)
        : await api.post(`/users/me/saved/${id}`)
      updateUser({ ...user, savedListings: res.data.savedListings })
    } catch (err) {
      console.error('Save failed:', err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={busy}
      aria-label={isSaved ? 'Remove from saved' : 'Save listing'}
      className="text-2xl disabled:opacity-60"
    >
      {isSaved ? '❤️' : '♡'}
    </button>
  )
}

export default SaveButton