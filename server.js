const express = require('express');
const postRoutes = require('./routes/postRoutes');
const { errorHandler, notFoundHandler } = require('./middleware/errorMiddleware');

// Initialize Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Middleware to parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// API Routes
app.use('/posts', postRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Blog REST API',
    version: '1.0.0',
    endpoints: {
      'GET /posts': 'Get all blog posts',
      'GET /posts/:id': 'Get a specific blog post',
      'POST /posts': 'Create a new blog post',
      'PUT /posts/:id': 'Update an existing blog post',
      'DELETE /posts/:id': 'Delete a blog post'
    }
  });
});

// 404 handler for undefined routes
app.use(notFoundHandler);

// Global error handling middleware
app.use(errorHandler);

// Server configuration
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Blog REST API server is running on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/`);
});

module.exports = app;
