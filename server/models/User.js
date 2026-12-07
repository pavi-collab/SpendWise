const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80
    },
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 24,
      unique: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true
    },
    password: {
      type: String,
      required: true,
      select: false
    },
    preferences: {
      monthlyBudget: { type: Number, default: 1000, min: 0 },
      currency: { type: String, enum: ['USD', 'CAD', 'EUR', 'GBP', 'INR'], default: 'USD' },
      theme: { type: String, enum: ['light', 'dark'], default: 'light' }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
