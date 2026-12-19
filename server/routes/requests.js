import express from 'express'
import mongoose from 'mongoose'
import Request from '../models/Request.js'
import Listing from '../models/Listing.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

router.post('/', auth, async(req, res) => {
    try {
        const { listingId, message, dueDate } = req.body

        if(!mongoose.isValidObjectId(listingId)) {
            return res.status(404).json({ message: 'Listing not found' })
        }
        const listing = await Listing.findById(listingId)
        if(!listing) {
            return res.status(404).json({ message: 'Listing not found' })
        }
        if(listing.owner.toString() === req.user.id) {
            return res
                .status(403)
                .json({ message: 'You cannot request your own listing'})
        }
        if(listing.status !== 'Available') {
            return res
                .status(409)
                .json({ message: 'This listing is not available right now'})
        }

        const duplicate = await Request.findOne({
            listing: listing._id,
            requester: req.user.id,
            status: 'Pending',
        })
        if(duplicate) {
            return res.status(409).json({
                message: 'You already have a pending request for this listing',
            })
        }

        let due
        if(listing.type === 'Rent' || listing.type === 'Lend'){
            if(!dueDate) {
                return res.status(400).json({ message: 'Return date is required' })
            }
            due = new Date(dueDate)
            if(Number.isNaN(due.getTime())) {
                return res.status(400).json({ message: 'Enter a valid return date' })
            }
            if(due <= new Date()) {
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
        if(err.name === 'ValidationError') {
            const message = Object.values(err.errors)
                .map((e) => e.message)
                .join(', ')
            return res.status(400).json({ message })
        }
        if(err.code === 11000) {
            return res.status(409).json({
                message: 'You already have a pending request for this listing',
            })
        }
        console.error('Create request error:', err.message)
        res.status(500).json({ message: 'Something went wrong' })
    }
})

export default router