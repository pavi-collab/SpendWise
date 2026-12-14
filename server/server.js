const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const Expense = require('./models/Expense');
const expenseRoutes = require('./routes/expenseRoutes');
const authRoutes = require('./routes/authRoutes');
const authenticateToken = require('./middleware/authenticateToken');
const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map(x => x.trim());
app.use(cors({ origin: (origin, callback) => {
  if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin not allowed by CORS'));
}}));
app.use(express.json({ limit: '1mb' }));
app.get('/', (_req, res) => res.send('SpendWise API is running!'));
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'SpendWise API' }));
app.use('/api/auth', authRoutes);
// Public assignment endpoint: returns expense documents for API verification.
// It intentionally omits account identifiers. Do not store sensitive real-world
// financial details in this public demo endpoint. App CRUD routes remain protected.
app.get('/api', async (_req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 }).select('title category amount paymentMethod date isRecurring tags -_id');
    res.json(expenses);
  } catch (error) { console.error('API retrieval error:', error); res.status(500).json({ message: 'Unable to retrieve expenses.' }); }
});
app.use('/api/expenses', authenticateToken, expenseRoutes);
app.use((err, _req, res, _next) => {
  console.error('Unhandled server error:', err.message);
  res.status(500).json({ message: 'An unexpected server error occurred.' });
});
const PORT = process.env.PORT || 5001;
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, '0.0.0.0', () => console.log(`SpendWise API listening on port ${PORT}`));
  } catch (error) { console.error('Server startup failed:', error.message); process.exit(1); }
}
if (require.main === module) startServer();
module.exports = app;
