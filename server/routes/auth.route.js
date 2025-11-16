// server/routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const User = require('../models/user.model'); // your user model

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1) basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Please fill all fields' });
    }

    // 2) check if email already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ msg: 'Email already registered' });
    }

    // 3) hash password
    const saltRounds = 10;
    const hashed = await bcrypt.hash(password, saltRounds);

    // 4) create & save user
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashed
    });

    // 5) respond (DO NOT send password)
    return res.status(201).json({
      msg: 'User registered successfully',
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('Register error:', err.message);
    return res.status(500).json({ msg: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) basic validation
    if (!email || !password) {
      return res.status(400).json({ msg: 'Please fill both fields' });
    }

    // 2) find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // 3) compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // 4) generate JWT (payload can be minimal)
    const payload = { id: user._id, name: user.name };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });

    // 5) respond with token and user info (do not send password)
    return res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
