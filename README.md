# Blog REST API with CRUD Operations

A RESTful API for managing blog posts built with Node.js and Express.js. This project demonstrates backend development, REST API design, and CRUD operations.

## Project Overview

This Blog REST API allows users to create, read, update, and delete blog posts through a well-structured RESTful interface. The API follows REST principles and returns proper HTTP status codes with JSON responses.

## Features

- **Create Blog Post**: Add new blog posts with title, content, author, and category
- **Get All Blog Posts**: Retrieve all blog posts in JSON format
- **Get Single Blog Post**: Retrieve a specific blog post by ID
- **Update Blog Post**: Modify existing blog posts (title, content, author, or category)
- **Delete Blog Post**: Remove blog posts by ID
- **Input Validation**: Validates all incoming requests
- **Error Handling**: Comprehensive error handling with meaningful messages
- **In-Memory Storage**: Uses in-memory array for data storage

  ---

## Technologies Used

- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework for Node.js
- **JavaScript**: ES6+ features

## API Endpoints

### Base URL
```
http://localhost:3000
```

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API documentation and available endpoints |
| GET | `/posts` | Get all blog posts |
| GET | `/posts/:id` | Get a specific blog post by ID |
| POST | `/posts` | Create a new blog post |
| PUT | `/posts/:id` | Update an existing blog post |
| DELETE | `/posts/:id` | Delete a blog post |

## Installation Steps

### Prerequisites
- Node.js installed on your machine (v14 or higher recommended)
- npm (Node Package Manager)

### Setup Instructions

1. **Clone or download the project**
   ```bash
   cd blog-rest-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```

4. **Verify the server is running**
   - Open your browser and visit: `http://localhost:3000`
   - You should see the API documentation

## Testing Instructions

### Using Postman / Thunder Client / Insomnia

#### 1. Get All Blog Posts
- **Method**: GET
- **URL**: `http://localhost:3000/posts`
- **Response**: Array of all blog posts

#### 2. Get Single Blog Post
- **Method**: GET
- **URL**: `http://localhost:3000/posts/1`
- **Response**: Single blog post object

#### 3. Create New Blog Post
- **Method**: POST
- **URL**: `http://localhost:3000/posts`
- **Headers**: `Content-Type: application/json`
- **Body** (JSON):
  ```json
  {
    "title": "Your Blog Title",
    "content": "Your blog content here...",
    "author": "Author Name",
    "category": "Technology"
  }
  ```
- **Response**: Created blog post with ID

#### 4. Update Blog Post
- **Method**: PUT
- **URL**: `http://localhost:3000/posts/1`
- **Headers**: `Content-Type: application/json`
- **Body** (JSON):
  ```json
  {
    "title": "Updated Title",
    "content": "Updated content..."
  }
  ```
- **Response**: Updated blog post object

#### 5. Delete Blog Post
- **Method**: DELETE
- **URL**: `http://localhost:3000/posts/1`
- **Response**: Success message

## Project Structure

```
blog-rest-api/
├── controllers/
│   └── postController.js      # Business logic for post operations
├── middleware/
│   ├── errorMiddleware.js     # Global error handling
│   └── validationMiddleware.js # Input validation
├── models/
│   └── postModel.js           # Data model and storage logic
├── routes/
│   └── postRoutes.js          # API route definitions
├── data/                      # (Reserved for future file-based storage)
├── server.js                  # Main application entry point
├── package.json               # Project dependencies and scripts
└── README.md                  # Project documentation
```

## HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or validation error |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

## API Response Format

All API responses follow this structure:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Data Model

Each blog post contains the following fields:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | Number | Auto-generated | Unique identifier for the post |
| title | String | Yes | Post title |
| content | String | Yes | Post content/body |
| author | String | Yes | Name of the author |
| category | String | Yes | Post category |
| createdDate | String | Auto-generated | ISO timestamp of creation |

## Validation Rules

- **Title**: Must be a non-empty string
- **Content**: Must be a non-empty string
- **Author**: Must be a non-empty string
- **Category**: Must be a non-empty string
- **ID**: Must be a valid number for post operations

## Error Handling

The API includes comprehensive error handling for:
- Invalid input data
- Missing required fields
- Invalid post IDs
- Server errors
- Route not found errors

## Future Enhancements (Bonus Features)

- MongoDB integration for persistent storage
- User authentication with JWT
- Pagination for blog posts
- Search and filter functionality
- API documentation with Swagger
- Deployment on Render/Railway

## Development Notes

- The API uses in-memory storage, so data is lost when the server restarts
- All dates are stored in ISO 8601 format
- The server runs on port 3000 by default (configurable via PORT environment variable)

## License

ISC

## Author

Created as part of Web Development Week 06 Minor Project
