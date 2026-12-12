import express from 'express'
import Listing, {
  CATEGORIES,
  LISTING_TYPES,
} from '../models/Listing.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

router.get('/', async (req, res) => {
  try {
    const { search, category, type } = req.query
    const page = Math.max(parseInt(req.query.page) || 1, 1)
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 12, 1), 50)

    const filter = { status: { $ne: 'Closed' } }

    if (search && String(search).trim() !== '') {
      filter.title = {
        $regex: escapeRegex(String(search).trim()),
        $options: 'i',
      }
    }
    if (category && CATEGORIES.includes(category)) {
      filter.category = category
    }
    if (type && LISTING_TYPES.includes(type)) {
      filter.type = type
    }

    const total = await Listing.countDocuments(filter)
    const listings = await Listing.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('owner', 'name')

    res.json({
      listings,
      page,
      total,
      totalPages: Math.max(Math.ceil(total / limit), 1),
    })
  } catch (err) {
    console.error('Get listings error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.post('/', auth, async (req, res) => {
  try {
    const { title, description, category, type, price, condition, location } =
      req.body

    const listing = await Listing.create({
      title,
      description,
      category,
      type,
      condition,
      location,
      price: price === undefined || price === '' ? 0 : Number(price),
      owner: req.user.id,
    })

    res.status(201).json({ message: 'Listing created', listing })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join(', ')
      return res.status(400).json({ message })
    }
    console.error('Create listing error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

export default router