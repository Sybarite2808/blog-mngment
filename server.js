require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const { logger, errorHandler } = require('./middleware/middleware');
const blogRoutes = require('./routes/blogRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use('/blogs', blogRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Blog Management System API is running!',
    timestamp: new Date().toISOString(),
    endpoints: {
      'POST /blogs': 'Create a new blog',
      'GET /blogs': 'Get all blogs (optional ?category=tech filter)',
      'GET /blogs/:id': 'Get blog by ID',
      'PATCH /blogs/:id': 'Update blog by ID',
      'DELETE /blogs/:id': 'Delete blog by ID'
    }
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Database connection and server startup
const startServer = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
      console.log(`📝 Blog Management System API: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down gracefully...');
  await mongoose.connection.close();
  console.log('📊 Database connection closed.');
  process.exit(0);
});

startServer();
