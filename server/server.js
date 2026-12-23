const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Always load server/.env relative to this file
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  })
);
app.use(express.json());
// Application routes
// Application routes
app.use('/api/applications', require('./routes/applicationRoutes'));

// Interview routes
app.use('/api/interviews', require('./routes/interviewRoutes'));

// Task routes
app.use('/api/tasks', require('./routes/taskRoutes'));
// Basic health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Connect to MongoDB before starting the Express server
const startServer = async () => {
  const PORT = process.env.PORT || 5000;

  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });

    // Graceful shutdown when stopping the process (Ctrl+C)
    const shutdown = async () => {
      console.log('Shutting down server...');
      await mongoose.connection.close();
      server.close(() => process.exit(0));
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
};

// Only start listening when run directly (allows Jest/Supertest to import app)
if (require.main === module) {
  startServer();
}

module.exports = app;
