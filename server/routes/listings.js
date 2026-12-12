import express from 'express'
import Listing from '../models/Listing.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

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