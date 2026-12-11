import express from 'express'
import User from '../models/User.js'
import { auth } from '../middleware/auth.js'

const router = express.Router()

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    res.json({ user })
  } catch (err) {
    console.error('Me error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

router.put('/me', auth, async (req, res) => {
  try {
    const { name, college, location } = req.body

    if (name !== undefined && String(name).trim() === '') {
      return res.status(400).json({ message: 'Name cannot be empty' })
    }

    const updates = {}
    if (name !== undefined) updates.name = String(name).trim()
    if (college !== undefined) updates.college = String(college).trim()
    if (location !== undefined) updates.location = String(location).trim()

    const user = await User.findByIdAndUpdate(req.user.id, updates, {
      new: true,
      runValidators: true,
    }).select('-passwordHash')

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    res.json({ message: 'Profile updated', user })
  } catch (err) {
    console.error('Update profile error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

export default router