const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { signToken } = require('../token');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { sendWelcomeEmail } = require('../services/emailService');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { msg: 'Too many authentication attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// @route   POST /api/auth/register
// @desc    Register a user
// @access  Public
router.post('/register', authLimiter, async (req, res) => {
  const { firstName, lastName, email, password } = req.body || {};

  const trimmedFirst = typeof firstName === 'string' ? firstName.trim() : '';
  const trimmedLast = typeof lastName === 'string' ? lastName.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (!trimmedFirst || trimmedFirst.length > 100 || !trimmedLast || trimmedLast.length > 100 ||
      trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail)) {
    return res.status(400).json({ msg: 'Please provide a valid first name, last name, and email address.' });
  }

  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ msg: 'Password must be at least 8 characters and no more than 72 UTF-8 bytes.' });
  }

  try {
    let user = await User.findOne({ email: trimmedEmail });

    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({
      firstName: trimmedFirst,
      lastName: trimmedLast,
      email: trimmedEmail,
      password,
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    sendWelcomeEmail({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    }).catch((err) => console.error('Welcome email error:', err));

    const token = signToken(user.id);
    return res.json({ token, user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email } });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', authLimiter, async (req, res) => {
  const { email, password } = req.body || {};
  const trimmedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

  if (trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail) ||
      typeof password !== 'string' || !password || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ msg: 'Please provide both email and password.' });
  }

  try {
    let user = await User.findOne({ email: trimmedEmail });

    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const token = signToken(user.id);
    return res.json({ token, user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email } });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   GET /api/auth/me
// @desc    Get logged in user
// @access  Private
router.get('/me', auth, async (req, res) => {
  res.set('Cache-Control', 'no-store');
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });
    return res.json({
      id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email,
      savedProducts: user.savedProducts, orders: user.orders,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   POST /api/auth/save-product
// @desc    Toggle saving a product
// @access  Private
router.post('/save-product', auth, async (req, res) => {
  try {
    const { productId } = req.body || {};
    if (typeof productId !== 'string' || !/^[a-z0-9_-]{1,160}$/i.test(productId)) {
      return res.status(400).json({ msg: 'Invalid product ID' });
    }
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    const index = user.savedProducts.indexOf(productId);
    if (index > -1) {
      // Product already saved, remove it
      user.savedProducts.splice(index, 1);
    } else {
      // Product not saved, add it
      user.savedProducts.push(productId);
    }

    await user.save();
    res.json(user.savedProducts);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
