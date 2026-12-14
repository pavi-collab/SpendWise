const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Expense = require('../models/Expense');
const authenticateToken = require('../middleware/authenticateToken');
const router = express.Router();

const currencies = ['USD', 'INR', 'EUR', 'GBP', 'CAD'];
function tokenFor(id) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not configured on the server.');
  return jwt.sign({ userId: id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}
function publicUser(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    createdAt: user.createdAt,
    preferences: {
      currency: user.preferences?.currency || 'USD',
      theme: user.preferences?.theme || 'light',
      monthlyBudget: Number(user.preferences?.monthlyBudget ?? 1000)
    }
  };
}

router.post('/register', async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const username = String(req.body.username || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!fullName || !username || !email || !password) return res.status(400).json({ message: 'Please complete all required fields.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
    if (username.length < 3 || username.length > 24) return res.status(400).json({ message: 'Username must be between 3 and 24 characters.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    const existing = await User.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(409).json({ message: existing.email === email ? 'An account with this email already exists.' : 'This username is already taken.' });
    const firstUser = (await User.countDocuments()) === 0;
    const user = await User.create({ fullName, username, email, password: await bcrypt.hash(password, 12) });
    if (firstUser) await Expense.updateMany({ $or: [{ userId: { $exists: false } }, { userId: null }] }, { $set: { userId: user._id } });
    res.status(201).json({ token: tokenFor(user._id), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Email or username is already registered.' });
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Could not create your account. Please try again.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (!email || !password) return res.status(400).json({ message: 'Enter your email and password.' });
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: 'Incorrect email or password.' });
    res.json({ token: tokenFor(user._id), user: publicUser(user) });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Unable to sign in right now.' });
  }
});

router.get('/me', authenticateToken, (req, res) => res.json({ user: publicUser(req.user) }));

router.put('/profile', authenticateToken, async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const username = String(req.body.username || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!fullName || !username || !email) return res.status(400).json({ message: 'Name, username and email are required.' });
    if (username.length < 3 || username.length > 24) return res.status(400).json({ message: 'Username must be between 3 and 24 characters.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
    const duplicate = await User.findOne({ _id: { $ne: req.user._id }, $or: [{ email }, { username }] });
    if (duplicate) return res.status(409).json({ message: 'That email or username is already in use.' });
    req.user.fullName = fullName; req.user.username = username; req.user.email = email;
    await req.user.save();
    res.json({ user: publicUser(req.user) });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Could not update your profile.' });
  }
});

router.put('/preferences', authenticateToken, async (req, res) => {
  try {
    const { currency, theme, monthlyBudget } = req.body;
    if (currency !== undefined && !currencies.includes(currency)) return res.status(400).json({ message: 'Unsupported currency.' });
    if (theme !== undefined && !['light', 'dark'].includes(theme)) return res.status(400).json({ message: 'Unsupported theme.' });
    if (monthlyBudget !== undefined && (!Number.isFinite(Number(monthlyBudget)) || Number(monthlyBudget) < 0)) return res.status(400).json({ message: 'Monthly budget must be zero or greater.' });
    req.user.preferences = {
      currency: currency ?? req.user.preferences?.currency ?? 'USD',
      theme: theme ?? req.user.preferences?.theme ?? 'light',
      monthlyBudget: monthlyBudget === undefined ? (req.user.preferences?.monthlyBudget ?? 1000) : Number(monthlyBudget)
    };
    await req.user.save();
    res.json({ user: publicUser(req.user) });
  } catch (error) {
    console.error('Preference update error:', error);
    res.status(500).json({ message: 'Could not save your preferences.' });
  }
});

module.exports = router;
