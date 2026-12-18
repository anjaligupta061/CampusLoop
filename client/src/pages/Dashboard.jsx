import { useEffect, useState } from 'react'
import { Package, Gift } from 'lucide-react'
import StatCard from '../components/StatCard'
import ListingCard from '../components/ListingCard'
import api from '../api'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user } = useAuth()
  const savedCount = user?.savedListings?.length ?? 0

  const [stats, setStats] = useState(null)
  const [explore, setExplore] = useState([])
  const [saved, setSaved] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        const [statsRes, listRes] = await Promise.all([
          api.get('/listings/stats'),
          api.get('/listings', { params: { limit: 3 } }),
        ])
        setStats(statsRes.data)
        setExplore(listRes.data.listings)
      } catch {
        setError('Could not load campus stats. Try again.')
      }
    }
    load()
  }, [])

  useEffect(() => {
    api
      .get('/users/me/saved')
      .then((res) => setSaved(res.data.listings))
      .catch(() => {})
  }, [savedCount])

  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
        Dashboard
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">
        Welcome back, {user?.name}! Here is a quick look at your campus activity.
      </p>

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Listings on campus" value={stats ? stats.total : '-'} icon={Package} />
        <StatCard label="Free items" value={stats ? stats.free : '-'} icon={Gift} />
      </div>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white">
          Saved listings
        </h2>
        {saved.length === 0 ? (
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            You have not saved anything yet. Tap the heart on a listing to save it.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((item) => (
              <ListingCard key={item._id} {...item} id={item._id} image={item.images?.[0]} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-xl font-semibold text-gray-900 dark:text-white">
          Explore listings
        </h2>
        {explore.length === 0 ? (
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            No listings yet.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((item) => (
              <ListingCard key={item._id} {...item} id={item._id} image={item.images?.[0]} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-night-card">
          <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
            Upcoming returns
          </h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            Nothing to return right now.
          </p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-night-card">
          <h2 className="font-heading text-lg font-semibold text-gray-900 dark:text-white">
            Recent activity
          </h2>
          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
            No activity yet.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Dashboard