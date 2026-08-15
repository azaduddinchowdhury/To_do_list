require('dotenv').config();

const dns = require('dns');

// Google DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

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

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Home route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Todo API is running successfully',
  });
});

// Cookie test route
app.get('/api/set-cookie', (req, res) => {
  res.cookie('todo_user', 'student_user', {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,
  });

  res.status(200).json({
    message: 'Cookie has been set!',
  });
});

// Todo routes
app.use('/api/todos', todoRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });