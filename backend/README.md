# 🚀 Innovara Agency Backend API

Complete Node.js + Express backend for Innovara Agency Website with MongoDB, JWT authentication, and all CRUD operations.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)
![Express](https://img.shields.io/badge/Express-4.18-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-8.0-green)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 📋 Features

### ✅ Authentication
- Admin registration and login
- JWT-based authentication
- Refresh token system
- Secure password hashing (bcrypt)
- Rate limiting on auth endpoints

### ✅ Admin Panel APIs
- **Services**: Create, read, update, delete services with features and pricing
- **Projects**: Full CRUD for portfolio projects with categories and technologies
- **Testimonials**: Manage client testimonials with ratings
- **Blog**: Complete blog post management with tags and categories
- **Contact Forms**: Manage submissions with status tracking

### ✅ Public APIs
- Get all services (with caching)
- Get services by slug
- Get all projects (with filtering)
- Get projects by category
- Get all testimonials
- Get all blog posts
- Submit contact forms

### ✅ Additional Features
- **Redis Caching**: Automatic caching of public endpoints
- **Email Service**: Nodemailer for sending emails
- **Image Uploads**: Cloudinary integration for image management
- **Validation**: Zod schemas for all inputs
- **Error Handling**: Comprehensive error handling middleware
- **Security**: Helmet.js, CORS, rate limiting
- **Logging**: Morgan HTTP request logger

---

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── config/           # Configuration files
│   │   ├── database.js   # MongoDB connection
│   │   ├── cloudinary.js # Cloudinary setup
│   │   └── redis.js      # Redis cache
│   │
│   ├── models/           # Mongoose schemas
│   │   ├── Admin.js
│   │   ├── Service.js
│   │   ├── Project.js
│   │   ├── Testimonial.js
│   │   ├── Blog.js
│   │   └── Contact.js
│   │
│   ├── controllers/      # Request handlers
│   │   ├── authController.js
│   │   ├── serviceController.js
│   │   ├── projectController.js
│   │   ├── testimonialController.js
│   │   ├── blogController.js
│   │   └── contactController.js
│   │
│   ├── routes/           # API routes
│   │   ├── authRoutes.js
│   │   ├── serviceRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── testimonialRoutes.js
│   │   ├── blogRoutes.js
│   │   └── contactRoutes.js
│   │
│   ├── middlewares/      # Middleware functions
│   │   └── authMiddleware.js
│   │
│   ├── schemas/          # Zod validation schemas
│   │   └── validationSchemas.js
│   │
│   ├── utils/            # Utility functions
│   │   ├── errorHandler.js
│   │   ├── tokenGenerator.js
│   │   ├── emailService.js
│   │   └── cloudinaryHelper.js
│   │
│   └── server.js         # Main application file
│
├── package.json          # Dependencies
├── .env.example          # Environment variables template
├── SETUP.md              # Setup instructions
├── API_DOCS.md           # API documentation
├── DEPLOYMENT.md         # Deployment guide
└── FRONTEND_INTEGRATION.md # Frontend connection guide
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB Atlas account (or local MongoDB)
- Cloudinary account (for image uploads)
- Gmail account (for email)

### Installation

1. **Navigate to backend**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
# Edit .env with your credentials
```

4. **Start development server**
```bash
npm run dev
```

5. **Server is running**
```
🚀 Server running on http://localhost:5000
```

---

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Register new admin |
| POST | `/auth/login` | ❌ | Login with email/password |
| GET | `/auth/profile` | ✅ | Get admin profile |
| POST | `/auth/change-password` | ✅ | Change password |
| POST | `/auth/refresh-token` | ✅ | Refresh access token |
| POST | `/auth/logout` | ✅ | Logout |

### Services Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/services` | ❌ | Get all services |
| GET | `/services/:slug` | ❌ | Get single service |
| POST | `/services` | ✅ | Create service |
| PUT | `/services/:id` | ✅ | Update service |
| DELETE | `/services/:id` | ✅ | Delete service |

### Projects Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/projects` | ❌ | Get all projects |
| GET | `/projects/categories` | ❌ | Get categories |
| GET | `/projects/:slug` | ❌ | Get single project |
| POST | `/projects` | ✅ | Create project |
| PUT | `/projects/:id` | ✅ | Update project |
| DELETE | `/projects/:id` | ✅ | Delete project |

### Other Endpoints

- `/testimonials` - Manage testimonials
- `/blog` - Manage blog posts
- `/contact` - Manage contact submissions

**Full documentation**: See `API_DOCS.md`

---

## 🔑 Environment Variables

```env
# Database
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/innovara_db

# JWT
JWT_SECRET=your_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRY=7d

# Email
EMAIL_USER=your@gmail.com
EMAIL_PASSWORD=app_password
CONTACT_EMAIL_TO=admin@innovara.com

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret

# Redis (optional)
REDIS_URL=redis://localhost:6379

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

See `.env.example` for complete list.

---

## 🔒 Security Features

- ✅ **JWT Authentication**: Secure token-based auth
- ✅ **Password Hashing**: bcryptjs for secure passwords
- ✅ **CORS**: Cross-origin requests configured
- ✅ **Helmet**: Security headers
- ✅ **Rate Limiting**: Brute force protection
- ✅ **Input Validation**: Zod schemas
- ✅ **Error Handling**: No sensitive data in errors
- ✅ **Environment Variables**: Secrets not in code

---

## 📊 Database Models

### Admin
```javascript
{
  email: String (unique),
  password: String (hashed),
  name: String,
  role: String (admin/superadmin),
  isActive: Boolean,
  lastLogin: Date,
  refreshTokens: Array,
  timestamps: true
}
```

### Service
```javascript
{
  title: String,
  slug: String (unique),
  description: String,
  features: Array,
  pricing: { startingPrice: Number },
  timeframe: { duration: Number, unit: String },
  isActive: Boolean,
  timestamps: true
}
```

### Project
```javascript
{
  title: String,
  slug: String (unique),
  category: String,
  technologies: Array,
  images: Array,
  featured: Boolean,
  timestamps: true
}
```

### Blog
```javascript
{
  title: String,
  slug: String (unique),
  content: String,
  category: String,
  tags: Array,
  published: Boolean,
  views: Number,
  timestamps: true
}
```

### Contact
```javascript
{
  name: String,
  email: String,
  service: String,
  message: String,
  status: String (new/read/replied/archived),
  timestamps: true
}
```

---

## 🧪 Testing

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Get All Services
```bash
curl http://localhost:5000/api/services
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@innovara.com","password":"password123"}'
```

### Using Postman
1. Import `innovara-backend.postman_collection.json`
2. Set `BASE_URL` variable
3. Set `ACCESS_TOKEN` after login
4. Test all endpoints

---

## 📦 Dependencies

- **express** (4.18) - Web framework
- **mongoose** (8.0) - MongoDB ODM
- **jsonwebtoken** (9.1) - JWT auth
- **bcryptjs** (2.4) - Password hashing
- **zod** (3.22) - Validation
- **nodemailer** (6.9) - Email service
- **cloudinary** (1.41) - Image uploads
- **redis** (4.6) - Caching
- **cors** (2.8) - CORS middleware
- **helmet** (7.1) - Security headers
- **morgan** (1.10) - Request logging
- **express-rate-limit** (7.1) - Rate limiting

---

## 🚀 Deployment

### Deploy to Render.com
1. Push code to GitHub
2. Create Render service from repository
3. Add environment variables
4. Deploy automatically

See `DEPLOYMENT.md` for detailed instructions.

### Deploy to Railway
1. Connect GitHub repository
2. Configure environment
3. Auto-deploy on push

### Deploy to AWS EC2
Set up Node.js, PM2, Nginx, and SSL certificates.

---

## 🔗 Frontend Integration

Your Next.js frontend connects to this backend:

```typescript
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const response = await fetch(`${API_URL}/services`);
const data = await response.json();
```

See `FRONTEND_INTEGRATION.md` for complete guide.

---

## 📊 Caching Strategy

### Cached Endpoints (Redis)
- GET `/services` - 1 hour TTL
- GET `/projects` - 1 hour TTL
- GET `/testimonials` - 1 hour TTL
- GET `/blog` - 30 min TTL

### Cache Invalidation
Automatically invalidates when:
- Creating new resource (POST)
- Updating resource (PUT)
- Deleting resource (DELETE)

### Fallback
If Redis unavailable, API still works without caching.

---

## 🛠️ Development

### Running in Watch Mode
```bash
npm run dev
```

### Code Structure
- Controllers: Business logic
- Models: Database schemas
- Routes: API endpoints
- Middlewares: Request processing
- Utils: Helper functions

### Adding New Endpoint
1. Create model in `src/models/`
2. Create controller in `src/controllers/`
3. Create routes in `src/routes/`
4. Add validation schema
5. Register routes in `server.js`

---

## 🐛 Troubleshooting

### MongoDB Connection Error
- Verify connection string
- Check IP whitelist
- Ensure credentials are correct

### Email Not Sending
- Use App Password (not regular password)
- Enable SMTP in Gmail settings
- Check CONTACT_EMAIL_TO is set

### CORS Errors
- Update FRONTEND_URL in .env
- Restart backend server
- Check browser console for origin

### Port Already in Use
```bash
lsof -i :5000  # Find process
kill -9 <PID>  # Kill process
```

---

## 📝 License

MIT License - Free to use

---

## 👥 Support

For issues and questions:
1. Check documentation files
2. Review error messages
3. Check Postman collection
4. Review troubleshooting section

---

## 🎯 Next Steps

1. ✅ Setup backend
2. ✅ Start server
3. ✅ Test with Postman
4. ✅ Connect frontend
5. ✅ Deploy to Render/Railway
6. ✅ Monitor in production

---

**Happy Coding!** 🚀

Made with ❤️ for Innovara Agency
