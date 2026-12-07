const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Expense = require('../models/Expense');
const authenticateToken = require('../middleware/authenticateToken');

const router = express.Router();

function createToken(userId) {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing from the server environment.');
  }

  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

function publicUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    createdAt: user.createdAt,
    preferences: user.preferences || { monthlyBudget: 1000, currency: 'USD', theme: 'light' }
  };
}

// Register a new account.
router.post('/register', async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const username = String(req.body.username || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!fullName || !username || !email || !password) {
      return res.status(400).json({ message: 'Please complete all required fields.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    if (username.length < 3 || username.length > 24) {
      return res.status(400).json({ message: 'Username must be between 3 and 24 characters.' });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    }

    const existing = await User.findOne({
      $or: [{ email }, { username }]
    });

    if (existing) {
      return res.status(409).json({
        message: existing.email === email
          ? 'An account with this email already exists.'
          : 'This username is already taken.'
      });
    }

    const isFirstUser = (await User.countDocuments()) === 0;
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      fullName,
      username,
      email,
      password: hashedPassword
    });

    // Preserve the existing sample expenses by assigning unowned legacy
    // records to the first account created in this installation.
    if (isFirstUser) {
      await Expense.updateMany(
        { $or: [{ userId: { $exists: false } }, { userId: null }] },
        { $set: { userId: user._id } }
      );
    }

    const token = createToken(user._id);
    res.status(201).json({ token, user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'Email or username is already registered.' });
    }
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Could not create your account. Please try again.' });
  }
});

// Sign in with email and password.
router.post('/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return res.status(400).json({ message: 'Enter your email and password.' });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Incorrect email or password.' });
    }

    const token = createToken(user._id);
    res.json({ token, user: publicUser(user) });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Unable to sign in right now.' });
  }
});


// Update the signed-in user's basic profile information.
router.patch('/profile', authenticateToken, async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const username = String(req.body.username || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();

    if (!fullName || !username || !email) {
      return res.status(400).json({ message: 'Full name, username, and email are required.' });
    }

    if (username.length < 3 || username.length > 24) {
      return res.status(400).json({ message: 'Username must be between 3 and 24 characters.' });
    }

    if (!/^[a-zA-Z0-9_.-]+$/.test(username)) {
      return res.status(400).json({ message: 'Username can contain letters, numbers, dots, underscores, and hyphens.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const duplicate = await User.findOne({
      _id: { $ne: req.user._id },
      $or: [{ email }, { username }]
    });

    if (duplicate) {
      return res.status(409).json({
        message: duplicate.email === email
          ? 'That email address is already in use.'
          : 'That username is already taken.'
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { fullName, username, email } },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'Account not found.' });
    }

    res.json({ user: publicUser(updatedUser) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'That email or username is already in use.' });
    }
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Could not update your profile. Please try again.' });
  }
});


// Update the signed-in user's application preferences.
router.patch('/preferences', authenticateToken, async (req, res) => {
  try {
    const updates = {};

    if (Object.prototype.hasOwnProperty.call(req.body, 'monthlyBudget')) {
      const monthlyBudget = Number(req.body.monthlyBudget);
      if (!Number.isFinite(monthlyBudget) || monthlyBudget < 0 || monthlyBudget > 1000000000) {
        return res.status(400).json({ message: 'Monthly budget must be a valid amount between 0 and 1,000,000,000.' });
      }
      updates['preferences.monthlyBudget'] = monthlyBudget;
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'currency')) {
      const currency = String(req.body.currency || '').toUpperCase();
      if (!['USD', 'CAD', 'EUR', 'GBP', 'INR'].includes(currency)) {
        return res.status(400).json({ message: 'Please choose a supported currency.' });
      }
      updates['preferences.currency'] = currency;
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'theme')) {
      const theme = String(req.body.theme || '').toLowerCase();
      if (!['light', 'dark'].includes(theme)) {
        return res.status(400).json({ message: 'Theme must be light or dark.' });
      }
      updates['preferences.theme'] = theme;
    }

    if (!Object.keys(updates).length) {
      return res.status(400).json({ message: 'No valid preferences were provided.' });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!user) return res.status(404).json({ message: 'Account not found.' });
    res.json({ user: publicUser(user) });
  } catch (error) {
    console.error('Preference update error:', error);
    res.status(500).json({ message: 'Could not save your preferences. Please try again.' });
  }
});

// Return the signed-in user's basic account information.
router.get('/me', authenticateToken, async (req, res) => {
  res.json({ user: publicUser(req.user) });
});

module.exports = router;
