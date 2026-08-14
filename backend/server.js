require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Override local DNS to fix querySrv ECONNREFUSED


const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Basic route to set a cookie (to demonstrate usage as requested)
app.get('/api/set-cookie', (req, res) => {
  res.cookie('todo_user', 'student_user', {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  });
  res.json({ message: 'Cookie has been set!' });
});

// Routes
app.use('/api/todos', todoRoutes);

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
