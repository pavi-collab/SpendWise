const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 80 },
  username: { type: String, required: true, trim: true, minlength: 3, maxlength: 24, unique: true },
  email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  password: { type: String, required: true, select: false },
  preferences: {
    currency: { type: String, enum: ['USD', 'INR', 'EUR', 'GBP', 'CAD'], default: 'USD' },
    theme: { type: String, enum: ['light', 'dark'], default: 'light' },
    monthlyBudget: { type: Number, min: 0, default: 1000 }
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
