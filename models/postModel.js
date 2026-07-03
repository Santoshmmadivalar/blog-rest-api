// In-memory data storage for blog posts
let posts = [
  {
    id: 1,
    title: "Getting Started with Node.js",
    content: "Node.js is a powerful JavaScript runtime built on Chrome's V8 JavaScript engine...",
    author: "John Doe",
    category: "Programming",
    createdDate: new Date().toISOString()
  },
  {
    id: 2,
    title: "Understanding REST APIs",
    content: "REST (Representational State Transfer) is an architectural style for designing networked applications...",
    author: "Jane Smith",
    category: "Web Development",
    createdDate: new Date().toISOString()
  }
];

// Generate unique ID for new posts
const generateId = () => {
  const maxId = posts.length > 0 ? Math.max(...posts.map(post => post.id)) : 0;
  return maxId + 1;
};

// Get all posts
const getAllPosts = () => {
  return posts;
};

// Get single post by ID
const getPostById = (id) => {
  return posts.find(post => post.id === id);
};

// Create new post
const createPost = (postData) => {
  const newPost = {
    id: generateId(),
    title: postData.title,
    content: postData.content,
    author: postData.author,
    category: postData.category,
    createdDate: new Date().toISOString()
  };
  posts.push(newPost);
  return newPost;
};

// Update existing post
const updatePost = (id, updateData) => {
  const postIndex = posts.findIndex(post => post.id === id);
  if (postIndex === -1) {
    return null;
  }
  
  // Update only provided fields
  posts[postIndex] = {
    ...posts[postIndex],
    title: updateData.title || posts[postIndex].title,
    content: updateData.content || posts[postIndex].content,
    author: updateData.author || posts[postIndex].author,
    category: updateData.category || posts[postIndex].category
  };
  
  return posts[postIndex];
};

// Delete post
const deletePost = (id) => {
  const postIndex = posts.findIndex(post => post.id === id);
  if (postIndex === -1) {
    return false;
  }
  posts.splice(postIndex, 1);
  return true;
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
};
