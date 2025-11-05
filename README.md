# Blog Management System

A comprehensive blog management system built with Node.js, Express, and MongoDB that allows users to create and manage blog posts with robust validation and clean architecture.

## 🚀 Features

- **CRUD Operations**: Create, Read, Update, Delete blog posts
- **Schema Validation**: Comprehensive validation for all blog fields
- **Category Filtering**: Filter blogs by category
- **View Tracking**: Automatic view increment on blog retrieval
- **Custom Middleware**: Logger and error handling middleware
- **Environment Configuration**: Secure configuration using .env
- **MVC Architecture**: Clean separation of concerns

## 📋 Requirements

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠 Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd blog-management-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/blogDB
   ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system.

5. **Run the application:**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|--------------|
| `GET` | `/` | Health check and API info | - |
| `POST` | `/blogs` | Create a new blog | - |
| `GET` | `/blogs` | Get all blogs | `?category=tech` |
| `GET` | `/blogs/:id` | Get blog by ID | - |
| `PATCH` | `/blogs/:id` | Update blog by ID | - |
| `DELETE` | `/blogs/:id` | Delete blog by ID | - |

## 📝 Blog Schema

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| `title` | String | Required, 5-100 chars | - |
| `content` | String | Required, min 20 chars | - |
| `author` | String | Required, letters/spaces only | - |
| `category` | String | Enum: tech, lifestyle, education, travel | tech |
| `views` | Number | Min 0 | 0 |
| `isPublished` | Boolean | - | false |
| `publishedAt` | Date | Required if published | - |
| `createdAt` | Date | Auto-generated | - |
| `updatedAt` | Date | Auto-generated | - |

## 🔧 Usage Examples

### Create a Blog
```bash
POST /blogs
Content-Type: application/json

{
  "title": "Getting Started with Node.js",
  "content": "Node.js is a powerful JavaScript runtime that allows you to build server-side applications...",
  "author": "John Doe",
  "category": "tech",
  "isPublished": true
}
```

### Get All Blogs
```bash
GET /blogs
```

### Get Blogs by Category
```bash
GET /blogs?category=tech
```

### Get Single Blog
```bash
GET /blogs/507f1f77bcf86cd799439011
```

### Update Blog
```bash
PATCH /blogs/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "title": "Updated: Getting Started with Node.js",
  "isPublished": true
}
```

### Delete Blog
```bash
DELETE /blogs/507f1f77bcf86cd799439011
```

## 🏗 Project Structure

```
blog-management-system/
├── controllers/
│   └── blogController.js     # Business logic for blog operations
├── middleware/
│   └── middleware.js         # Custom logger and error handler
├── models/
│   └── Blog.js              # MongoDB schema and validations
├── routes/
│   └── blogRoutes.js        # API route definitions
├── .env                     # Environment variables
├── server.js               # Main application entry point
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
```

## ✅ Validation Rules

- **Title**: 5-100 characters, required
- **Content**: Minimum 20 characters, required
- **Author**: Letters and spaces only, required
- **Category**: Must be one of: tech, lifestyle, education, travel
- **Views**: Cannot be negative
- **Published Date**: Required when `isPublished` is true

## 🔍 Features in Detail

### Custom Validations
- Automatic `publishedAt` setting when blog is published
- Custom validator ensures published blogs have a publish date
- Regex validation for author names

### Middleware
- **Logger**: Logs all requests with timestamp, method, and URL
- **Error Handler**: Comprehensive error handling for validation, cast, and duplicate key errors

### View Tracking
- Automatically increments view count when a blog is retrieved by ID
- Uses `.save()` method for proper validation and middleware execution

## 🧪 Testing the API

You can test the API using tools like:
- **Postman**: Import the endpoints and test each operation
- **cURL**: Use command line to send HTTP requests
- **Thunder Client**: VS Code extension for API testing

### Sample Test Flow:
1. Create a blog post
2. Retrieve all blogs
3. Filter blogs by category
4. Get a specific blog (view count should increment)
5. Update the blog
6. Delete the blog

## 🚀 Deployment

The application is ready for deployment to platforms like:
- Heroku
- AWS
- Digital Ocean
- Railway
- Render

Make sure to:
1. Set environment variables in your deployment platform
2. Use a cloud MongoDB service (MongoDB Atlas)
3. Update the `MONGO_URI` accordingly

## 🔒 Security Considerations

- Environment variables for sensitive data
- Input validation and sanitization
- Error handling without exposing internal details
- Proper HTTP status codes

## 📈 Future Enhancements

- User authentication and authorization
- Image upload for blog posts
- Comments system
- Blog search functionality
- Pagination for large datasets
- Rate limiting
- Caching mechanisms

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For any questions or issues, please create an issue in the repository or contact the development team.
