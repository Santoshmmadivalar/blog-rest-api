// Middleware to validate post data for creation
const validatePostCreation = (req, res, next) => {
  const { title, content, author, category } = req.body;
  
  // Check if all required fields are present
  if (!title || !content || !author || !category) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required',
      missingFields: {
        title: !title ? 'Title is required' : undefined,
        content: !content ? 'Content is required' : undefined,
        author: !author ? 'Author is required' : undefined,
        category: !category ? 'Category is required' : undefined
      }
    });
  }
  
  // Validate field types and lengths
  if (typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Title must be a non-empty string'
    });
  }
  
  if (typeof content !== 'string' || content.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Content must be a non-empty string'
    });
  }
  
  if (typeof author !== 'string' || author.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Author must be a non-empty string'
    });
  }
  
  if (typeof category !== 'string' || category.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Category must be a non-empty string'
    });
  }
  
  // Trim whitespace from fields
  req.body.title = title.trim();
  req.body.content = content.trim();
  req.body.author = author.trim();
  req.body.category = category.trim();
  
  next();
};

// Middleware to validate post data for update
const validatePostUpdate = (req, res, next) => {
  const { title, content, author, category } = req.body;
  
  // Check if at least one field is provided
  if (!title && !content && !author && !category) {
    return res.status(400).json({
      success: false,
      message: 'At least one field must be provided for update'
    });
  }
  
  // Validate provided fields
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Title must be a non-empty string'
      });
    }
    req.body.title = title.trim();
  }
  
  if (content !== undefined) {
    if (typeof content !== 'string' || content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Content must be a non-empty string'
      });
    }
    req.body.content = content.trim();
  }
  
  if (author !== undefined) {
    if (typeof author !== 'string' || author.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Author must be a non-empty string'
      });
    }
    req.body.author = author.trim();
  }
  
  if (category !== undefined) {
    if (typeof category !== 'string' || category.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Category must be a non-empty string'
      });
    }
    req.body.category = category.trim();
  }
  
  next();
};

module.exports = {
  validatePostCreation,
  validatePostUpdate
};
