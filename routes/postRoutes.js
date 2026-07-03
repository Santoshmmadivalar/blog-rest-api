const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { validatePostCreation, validatePostUpdate } = require('../middleware/validationMiddleware');

// GET /posts - Retrieve all blog posts
router.get('/', postController.getAllPosts);

// GET /posts/:id - Retrieve a specific blog post by ID
router.get('/:id', postController.getPostById);

// POST /posts - Create a new blog post
router.post('/', validatePostCreation, postController.createPost);

// PUT /posts/:id - Update an existing blog post
router.put('/:id', validatePostUpdate, postController.updatePost);

// DELETE /posts/:id - Delete a blog post
router.delete('/:id', postController.deletePost);

module.exports = router;
