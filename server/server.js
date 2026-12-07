const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const Expense = require('./models/Expense');
const expenseRoutes = require('./routes/expenseRoutes');
const authRoutes = require('./routes/authRoutes');
const authenticateToken = require('./middleware/authenticateToken');

const app = express();

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(',').map(origin => origin.trim())
  : true;

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('SpendWise API is running!');
});

// Account registration and login are public; /me requires a valid token.
app.use('/api/auth', authRoutes);

// Required project endpoint. It returns the signed-in user's MongoDB
// documents as JSON rather than exposing every user's private expenses.
app.get('/api', authenticateToken, async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    console.error('Error retrieving API data:', error);
    res.status(500).json({ message: 'Unable to retrieve expenses.' });
  }
});

app.use('/api/expenses', authenticateToken, expenseRoutes);

const PORT = process.env.PORT || 5001;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  }
}

startServer();
