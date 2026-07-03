const postModel = require('../models/postModel');

// Controller function to get all posts
const getAllPosts = (req, res) => {
  try {
    const posts = postModel.getAllPosts();
    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving posts',
      error: error.message
    });
  }
};

// Controller function to get a single post by ID
const getPostById = (req, res) => {
  try {
    const { id } = req.params;
    const postId = parseInt(id);
    
    if (isNaN(postId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID. ID must be a number.'
      });
    }
    
    const post = postModel.getPostById(postId);
    
    if (!post) {
      return res.status(404).json({
        success: false,
        message: `Post with ID ${postId} not found`
      });
    }
    
    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving post',
      error: error.message
    });
  }
};

// Controller function to create a new post
const createPost = (req, res) => {
  try {
    const { title, content, author, category } = req.body;
    
    // Validation is handled by middleware, but double-check here
    if (!title || !content || !author || !category) {
      return res.status(400).json({
        success: false,
        message: 'All fields (title, content, author, category) are required'
      });
    }
    
    const newPost = postModel.createPost({ title, content, author, category });
    
    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: newPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating post',
      error: error.message
    });
  }
};

// Controller function to update an existing post
const updatePost = (req, res) => {
  try {
    const { id } = req.params;
    const postId = parseInt(id);
    const { title, content, author, category } = req.body;
    
    if (isNaN(postId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID. ID must be a number.'
      });
    }
    
    // Check if at least one field is provided for update
    if (!title && !content && !author && !category) {
      return res.status(400).json({
        success: false,
        message: 'At least one field (title, content, author, or category) must be provided for update'
      });
    }
    
    const updatedPost = postModel.updatePost(postId, { title, content, author, category });
    
    if (!updatedPost) {
      return res.status(404).json({
        success: false,
        message: `Post with ID ${postId} not found`
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPost
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating post',
      error: error.message
    });
  }
};

// Controller function to delete a post
const deletePost = (req, res) => {
  try {
    const { id } = req.params;
    const postId = parseInt(id);
    
    if (isNaN(postId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid post ID. ID must be a number.'
      });
    }
    
    const deleted = postModel.deletePost(postId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: `Post with ID ${postId} not found`
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting post',
      error: error.message
    });
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
