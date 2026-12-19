import express from 'express'
import mongoose from 'mongoose'
import Request from '../models/Request.js'
import Listing from '../models/Listing.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

router.post('/', auth, async (req, res) => {
  try {
    const { listingId, message, dueDate } = req.body

    if (!mongoose.isValidObjectId(listingId)) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    const listing = await Listing.findById(listingId)
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }

    if (listing.owner.toString() === req.user.id) {
      return res
        .status(403)
        .json({ message: 'You cannot request your own listing' })
    }
    if (listing.status !== 'Available') {
      return res
        .status(409)
        .json({ message: 'This listing is not available right now' })
    }

    const duplicate = await Request.findOne({
      listing: listing._id,
      requester: req.user.id,
      status: 'Pending',
    })
    if (duplicate) {
      return res.status(409).json({
        message: 'You already have a pending request for this listing',
      })
    }

    let due
    if (listing.type === 'Rent' || listing.type === 'Lend') {
      if (!dueDate) {
        return res.status(400).json({ message: 'Return date is required' })
      }
      due = new Date(dueDate)
      if (Number.isNaN(due.getTime())) {
        return res.status(400).json({ message: 'Enter a valid return date' })
      }
      if (due <= new Date()) {
        return res
          .status(400)
          .json({ message: 'Return date must be in the future' })
      }
    }

    const request = await Request.create({
      listing: listing._id,
      requester: req.user.id,
      owner: listing.owner,
      message,
      dueDate: due,
    })

    res.status(201).json({ message: 'Request sent', request })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const message = Object.values(err.errors)
        .map((e) => e.message)
        .join(', ')
      return res.status(400).json({ message })
    }
    if (err.code === 11000) {
      return res.status(409).json({
        message: 'You already have a pending request for this listing',
      })
    }
    console.error('Create request error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.get('/mine', auth, async (req, res) => {
  try {
    const requests = await Request.find({ requester: req.user.id })
      .sort({ createdAt: -1 })
      .populate('listing', 'title type images status')
      .populate('owner', 'name')
    res.json({ requests })
  } catch (err) {
    console.error('My requests error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.get('/incoming', auth, async (req, res) => {
  try {
    const requests = await Request.find({ owner: req.user.id })
      .sort({ createdAt: -1 })
      .populate('listing', 'title type images status')
      .populate('requester', 'name')
    res.json({ requests })
  } catch (err) {
    console.error('Incoming requests error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

async function loadPending(req, res, who) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(404).json({ message: 'Request not found' })
    return null
  }
  const request = await Request.findById(req.params.id)
  if (!request) {
    res.status(404).json({ message: 'Request not found' })
    return null
  }
  if (request[who].toString() !== req.user.id) {
    res.status(403).json({
      message:
        who === 'owner'
          ? 'Only the listing owner can do this'
          : 'You can only cancel your own requests',
    })
    return null
  }
  if (request.status !== 'Pending') {
    res
      .status(409)
      .json({ message: `This request is already ${request.status}` })
    return null
  }
  return request
}

router.patch('/:id/approve', auth, async (req, res) => {
  try {
    const request = await loadPending(req, res, 'owner')
    if (!request) return

    const listing = await Listing.findById(request.listing)
    if (!listing || listing.status !== 'Available') {
      return res
        .status(409)
        .json({ message: 'This listing is no longer available' })
    }

    request.status = 'Approved'
    await request.save()

    listing.status = 'Reserved'
    await listing.save()

    await Request.updateMany(
      { listing: listing._id, status: 'Pending', _id: { $ne: request._id } },
      { status: 'Rejected' }
    )

    res.json({ message: 'Request approved', request })
  } catch (err) {
    console.error('Approve error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.patch('/:id/reject', auth, async (req, res) => {
  try {
    const request = await loadPending(req, res, 'owner')
    if (!request) return
    request.status = 'Rejected'
    await request.save()
    res.json({ message: 'Request rejected', request })
  } catch (err) {
    console.error('Reject error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.patch('/:id/cancel', auth, async (req, res) => {
  try {
    const request = await loadPending(req, res, 'requester')
    if (!request) return
    request.status = 'Cancelled'
    await request.save()
    res.json({ message: 'Request cancelled', request })
  } catch (err) {
    console.error('Cancel error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

export default router