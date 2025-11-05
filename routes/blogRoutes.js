const express = require('express');
const router = express.Router();
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
} = require('../controllers/blogController');

// POST /blogs - Create a new blog
router.post('/', createBlog);

// GET /blogs - Get all blogs (with optional category filter)
router.get('/', getAllBlogs);

// GET /blogs/:id - Get a single blog by ID
router.get('/:id', getBlogById);

// PATCH /blogs/:id - Update a blog by ID
router.patch('/:id', updateBlog);

// DELETE /blogs/:id - Delete a blog by ID
router.delete('/:id', deleteBlog);

module.exports = router;
