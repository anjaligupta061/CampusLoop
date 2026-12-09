import express from 'express'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'

const router = express.Router()

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, college, location } = req.body

    if (!name || name.trim() === '') {
      return res.status(400).json({ message: 'Name is required' })
    }
    if (!email || !emailPattern.test(email)) {
      return res.status(400).json({ message: 'Enter a valid email' })
    }
    if (!password || password.length < 8) {
      return res
        .status(400)
        .json({ message: 'Password must be at least 8 characters' })
    }

    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' })
    }

    const passwordHash = await bcrypt.hash(password, 10)

    const user = await User.create({
      name,
      email,
      passwordHash,
      college,
      location,
    })

    res.status(201).json({
      message: 'Registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        college: user.college,
        location: user.location,
        role: user.role,
      },
    })
  } catch (err) {
    console.error('Register error:', err.message)
    res.status(500).json({ message: 'Something went wrong' })
  }
})

export default router