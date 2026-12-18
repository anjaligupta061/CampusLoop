import express from 'express'
import mongoose from 'mongoose'
import Listing, {
  CATEGORIES,
  CONDITIONS,
  LISTING_TYPES,
} from '../models/Listing.js'
import { auth } from '../middleware/auth.js'
import multer from 'multer'
import { uploadBuffer } from '../config/cloudinary.js'

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 3 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (allowed.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only JPG, PNG or WEBP images are allowed'))
    }
  },
})

function handleUpload(req, res, next) {
  upload.array('images', 3)(req, res, (err) => {
    if (err) {
      const message =
        err.code === 'LIMIT_FILE_SIZE'
          ? 'Each image must be under 5 MB'
          : err.code === 'LIMIT_UNEXPECTED_FILE' || err.code === 'LIMIT_FILE_COUNT'
            ? 'You can upload at most 3 images'
            : err.message
      return res.status(400).json({ message })
    }
    next()
  })
}

const EDITABLE_FIELDS = [
  'title',
  'description',
  'category',
  'type',
  'condition',
  'location',
]

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

router.get('/', async (req, res) => {
  try {
    const { search, category, type, condition, minPrice, maxPrice, sort } = req.query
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

    if (condition && CONDITIONS.includes(condition)) {
      filter.condition = condition
    }

    const priceFilter = {}
    const min = Number(minPrice)
    const max = Number(maxPrice)
    if (minPrice !== undefined && minPrice !== '' && min >= 0) {
      priceFilter.$gte = min
    }
    if (maxPrice !== undefined && maxPrice !== '' && max >= 0) {
      priceFilter.$lte = max
    }
    if (Object.keys(priceFilter).length > 0) {
      filter.price = priceFilter
    }

    const SORTS = {
      newest: { createdAt: -1 },
      priceAsc: { price: 1, createdAt: -1 },
      priceDesc: { price: -1, createdAt: -1 },
    }
    const sortBy = SORTS[sort] || SORTS.newest


    const total = await Listing.countDocuments(filter)
    const listings = await Listing.find(filter)
      .sort(sortBy)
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

router.get('/stats', async (req, res) => {
  try {
    const open = { status: { $ne: 'Closed' } }
    const total = await Listing.countDocuments(open)
    const free = await Listing.countDocuments({ ...open, price: 0 })
    res.json({ total, free })
  } catch (err) {
    console.error('Stats error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    const listing = await Listing.findById(req.params.id).populate(
      'owner',
      'name'
    )
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    res.json({ listing })
  } catch (err) {
    console.error('Get listing error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.post('/', auth, handleUpload, async (req, res) => {
  try {
    const { title, description, category, type, price, condition, location } =
      req.body

    const images = []
    for (const file of req.files || []) {
      images.push(await uploadBuffer(file.buffer))
    }

    const listing = await Listing.create({
      title,
      description,
      category,
      type,
      condition,
      location,
      price: price === undefined || price === '' ? 0 : Number(price),
      images,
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

router.put('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    const listing = await Listing.findById(req.params.id)
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    if (listing.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: 'You can only edit your own listings' })
    }

    for (const field of EDITABLE_FIELDS) {
      if (req.body[field] !== undefined) {
        listing[field] = req.body[field]
      }
    }
    if (req.body.price !== undefined && req.body.price !== '') {
      listing.price = Number(req.body.price)
    }
    if (listing.type === 'Lend' || listing.type === 'Giveaway') {
      listing.price = 0
    }

    await listing.save()
    res.json({ message: 'Listing updated', listing })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join(', ')
      return res.status(400).json({ message })
    }
    console.error('Update listing error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    const listing = await Listing.findById(req.params.id)
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    if (listing.owner.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: 'You can only delete your own listings' })
    }

    await listing.deleteOne()
    res.json({ message: 'Listing deleted' })
  } catch (err) {
    console.error('Delete listing error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

export default router