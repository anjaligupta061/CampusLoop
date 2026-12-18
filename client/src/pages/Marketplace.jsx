import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ListingCard from '../components/ListingCard'
import api from '../api'
import { categories } from '../data/categories'

const types = ['All', 'Sell', 'Rent', 'Lend', 'Giveaway']
const conditions = ['Like new', 'Excellent', 'Good', 'Fair']
const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'priceAsc', label: 'Price: low to high' },
  { value: 'priceDesc', label: 'Price: high to low' },
]

const selectClass =
  'rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 dark:border-white/10 dark:bg-night-card dark:text-gray-200'
const priceClass =
  'w-28 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white'

function Marketplace() {
  const [searchParams] = useSearchParams()
  const [searchText, setSearchText] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'All'
  )
  const [selectedCondition, setSelectedCondition] = useState('All')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [debouncedMin, setDebouncedMin] = useState('')
  const [debouncedMax, setDebouncedMax] = useState('')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)

  const [listings, setListings] = useState([])
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText)
      setDebouncedMin(minPrice)
      setDebouncedMax(maxPrice)
      setPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchText, minPrice, maxPrice])

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        setLoading(true)
        setError('')
        const params = { page, sort }
        if (debouncedSearch.trim() !== '') params.search = debouncedSearch.trim()
        if (selectedType !== 'All') params.type = selectedType
        if (selectedCategory !== 'All') params.category = selectedCategory
        if (selectedCondition !== 'All') params.condition = selectedCondition
        if (debouncedMin !== '') params.minPrice = debouncedMin
        if (debouncedMax !== '') params.maxPrice = debouncedMax

        const res = await api.get('/listings', { params })
        if (ignore) return
        setListings(res.data.listings)
        setTotalPages(res.data.totalPages)
      } catch (err) {
        if (ignore) return
        setError(
          err.response?.data?.message || 'Could not load listings. Try again.'
        )
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [
    debouncedSearch,
    selectedType,
    selectedCategory,
    selectedCondition,
    debouncedMin,
    debouncedMax,
    sort,
    page,
  ])

  function clearFilters() {
    setSearchText('')
    setSelectedType('All')
    setSelectedCategory('All')
    setSelectedCondition('All')
    setMinPrice('')
    setMaxPrice('')
    setSort('newest')
    setPage(1)
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white">
            Marketplace
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Browse resources shared by students on campus.
          </p>
        </div>
        <Link
          to="/create-listing"
          className="rounded-full bg-brand-600 px-5 py-3 text-sm font-medium text-white hover:bg-brand-700"
        >
          + Create Listing
        </Link>
      </div>

      <input
        type="text"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        placeholder="Search listings..."
        className="mt-4 w-full rounded-full border border-gray-200 bg-white px-5 py-3 text-gray-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-night-card dark:text-white md:max-w-md"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => {
              setSelectedType(t)
              setPage(1)
            }}
            className={
              selectedType === t
                ? 'rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white'
                : 'rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 dark:border-white/10 dark:bg-night-card dark:text-gray-200'
            }
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={selectedCondition}
          onChange={(e) => {
            setSelectedCondition(e.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="All">Any condition</option>
          {conditions.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="0"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          placeholder="Min ₹"
          className={priceClass}
        />
        <input
          type="number"
          min="0"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Max ₹"
          className={priceClass}
        />

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value)
            setPage(1)
          }}
          className={selectClass}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        <button
          onClick={clearFilters}
          className="text-sm font-medium text-brand-600 hover:underline"
        >
          Clear filters
        </button>
      </div>

      {loading && (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          Loading listings...
        </p>
      )}

      {error && <p className="mt-6 text-sm text-red-600">{error}</p>}

      {!loading && !error && listings.length === 0 && (
        <p className="mt-6 text-gray-600 dark:text-gray-300">
          No listings found. Try different filters.
        </p>
      )}

      {!error && listings.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((item) => (
            <ListingCard
              key={item._id}
              {...item}
              id={item._id}
              image={item.images?.[0]}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center gap-4">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 disabled:opacity-50 dark:border-white/10 dark:text-gray-200"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 dark:text-gray-300">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            className="rounded-full border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 disabled:opacity-50 dark:border-white/10 dark:text-gray-200"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default Marketplace