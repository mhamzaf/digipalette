# 🚀 Backend Quick Reference Guide

## 📁 File Structure at a Glance

```
backend/
├── src/
│   ├── config/          → Database, Redis, Cloudinary configs
│   ├── models/          → MongoDB schemas (6 models)
│   ├── controllers/     → Business logic (6 controllers)
│   ├── routes/          → API endpoints (6 route files)
│   ├── middlewares/     → Auth middleware
│   ├── schemas/         → Zod validation
│   ├── utils/           → Helpers (email, tokens, cloudinary)
│   └── server.js        → Main app file
├── package.json         → Dependencies
├── .env.example         → Environment template
└── [Documentation files]
```

---

## 🔧 Common Commands

```bash
# Setup
npm install

# Development
npm run dev              # Start with auto-reload

# Production
npm run start            # Start server

# Testing
curl http://localhost:5000/api/health
```

---

## 🔐 Auth Flow

```
1. Admin registers/logins
2. Backend returns accessToken + refreshToken
3. Frontend stores tokens
4. Frontend sends accessToken in every request header
5. When token expires, use refreshToken to get new token
```

**Header Format**:
```
Authorization: Bearer <access_token>
```

---

## 📊 Models (6 Total)

| Model | Fields | Purpose |
|-------|--------|---------|
| Admin | email, password, role | Authentication |
| Service | title, slug, features, pricing | Services listing |
| Project | title, slug, category, technologies | Portfolio items |
| Testimonial | name, role, message, rating | Client reviews |
| Blog | title, slug, content, tags | Blog posts |
| Contact | name, email, message, status | Contact form submissions |

---

## 🛣️ API Routes (35+ endpoints)

### 🔑 Auth (6 endpoints)
- POST `/auth/register`
- POST `/auth/login`
- GET `/auth/profile`
- POST `/auth/change-password`
- POST `/auth/refresh-token`
- POST `/auth/logout`

### 🛠 Services (5 endpoints)
- GET `/services`
- GET `/services/:slug`
- POST `/services` (admin)
- PUT `/services/:id` (admin)
- DELETE `/services/:id` (admin)

### 📦 Projects (6 endpoints)
- GET `/projects`
- GET `/projects/:slug`
- GET `/projects/categories`
- POST `/projects` (admin)
- PUT `/projects/:id` (admin)
- DELETE `/projects/:id` (admin)

### 💬 Testimonials (4 endpoints)
- GET `/testimonials`
- POST `/testimonials` (admin)
- PUT `/testimonials/:id` (admin)
- DELETE `/testimonials/:id` (admin)

### 📝 Blog (7 endpoints)
- GET `/blog`
- GET `/blog/:slug`
- GET `/blog/categories`
- GET `/blog/tags`
- POST `/blog` (admin)
- PUT `/blog/:id` (admin)
- DELETE `/blog/:id` (admin)

### 📧 Contact (7 endpoints)
- POST `/contact` (public)
- GET `/contact/admin/list` (admin)
- GET `/contact/admin/stats` (admin)
- GET `/contact/admin/:id` (admin)
- PUT `/contact/admin/:id` (admin)
- DELETE `/contact/admin/:id` (admin)
- POST `/contact/admin/bulk/archive` (admin)

---

## 🔌 Environment Variables

```env
# MUST CONFIGURE
MONGODB_URI=              # MongoDB connection
JWT_SECRET=               # JWT secret (32+ chars)
EMAIL_USER=               # Gmail address
EMAIL_PASSWORD=           # Gmail app password
CLOUDINARY_CLOUD_NAME=    # Cloudinary cloud name
CLOUDINARY_API_KEY=       # Cloudinary API key
CLOUDINARY_API_SECRET=    # Cloudinary API secret

# OPTIONAL
REDIS_URL=                # Redis URL (auto-disable if not set)
ADMIN_EMAIL=              # Default admin email
ADMIN_PASSWORD=           # Default admin password

# CONFIG
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## 📍 Test Requests

### Register Admin
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@innovara.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@innovara.com",
    "password": "password123"
  }'
```

### Get Services
```bash
curl http://localhost:5000/api/services
```

### Submit Contact (Public)
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "email": "john@example.com",
    "service": "Web Development",
    "message": "I need a website"
  }'
```

---

## 📚 File-by-File Purpose

### Core Files
- `src/server.js` → Express app, middleware, routes, error handling
- `package.json` → Dependencies and scripts

### Config Files
- `src/config/database.js` → MongoDB connection
- `src/config/cloudinary.js` → Image upload service
- `src/config/redis.js` → Caching service
- `.env.example` → Environment template

### Models (6 Schemas)
- `src/models/Admin.js` → Admin users
- `src/models/Service.js` → Services offered
- `src/models/Project.js` → Portfolio projects
- `src/models/Testimonial.js` → Client reviews
- `src/models/Blog.js` → Blog posts
- `src/models/Contact.js` → Contact submissions

### Controllers (6 Logic Layers)
- `src/controllers/authController.js` → Authentication logic
- `src/controllers/serviceController.js` → Service CRUD
- `src/controllers/projectController.js` → Project CRUD
- `src/controllers/testimonialController.js` → Testimonial CRUD
- `src/controllers/blogController.js` → Blog CRUD
- `src/controllers/contactController.js` → Contact handling

### Routes (6 Routers)
- `src/routes/authRoutes.js` → Auth endpoints
- `src/routes/serviceRoutes.js` → Service endpoints
- `src/routes/projectRoutes.js` → Project endpoints
- `src/routes/testimonialRoutes.js` → Testimonial endpoints
- `src/routes/blogRoutes.js` → Blog endpoints
- `src/routes/contactRoutes.js` → Contact endpoints

### Utilities
- `src/middlewares/authMiddleware.js` → JWT verification
- `src/schemas/validationSchemas.js` → Zod schemas (7+)
- `src/utils/errorHandler.js` → Error handling
- `src/utils/tokenGenerator.js` → JWT creation
- `src/utils/emailService.js` → Nodemailer setup
- `src/utils/cloudinaryHelper.js` → Image uploads

---

## 🚀 Deployment Checklist

- [ ] Environment variables configured
- [ ] MongoDB Atlas setup
- [ ] Cloudinary account created
- [ ] Gmail App Password generated
- [ ] Code pushed to GitHub
- [ ] Render/Railway account ready
- [ ] CORS origin set correctly
- [ ] Health check working
- [ ] Database connection verified
- [ ] Email service tested

---

## 🔒 Security Notes

1. **Never commit .env file**
2. **Use strong JWT secrets** (32+ characters)
3. **Use Gmail App Password**, not regular password
4. **Update CORS origin** to production URL
5. **Use HTTPS** in production
6. **Whitelist database IPs** in MongoDB Atlas
7. **Rate limiting** enabled by default
8. **Input validation** with Zod on all endpoints

---

## 🐛 Common Issues & Solutions

### Port 5000 Already in Use
```bash
# Kill process on port 5000
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Failed
- Check connection string
- Verify credentials
- Whitelist your IP in MongoDB Atlas

### CORS Error from Frontend
- Update FRONTEND_URL in .env
- Restart backend server
- Check http://localhost:3000 is exact URL

### Email Not Sending
- Use Gmail App Password
- Enable 2-Factor Authentication
- Check CONTACT_EMAIL_TO is set

### Redis Connection Failed
- Redis is optional, API works without it
- Start Redis server if needed
- Or remove REDIS_URL from .env

---

## 📱 Frontend Integration

Update frontend `.env`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

In frontend code:
```typescript
const API = process.env.NEXT_PUBLIC_API_URL;
fetch(`${API}/services`);
```

---

## 📊 Statistics

- **35+ API Endpoints**
- **6 Mongoose Models**
- **6 Controllers**
- **7+ Validation Schemas**
- **6 Route Files**
- **4 Utility Files**
- **Comprehensive Documentation**
- **Production Ready**

---

## 📖 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Main overview |
| `SETUP.md` | Installation & configuration |
| `API_DOCS.md` | Complete API reference |
| `DEPLOYMENT.md` | Deploy to Render, Railway, AWS |
| `FRONTEND_INTEGRATION.md` | Connect frontend to backend |
| `innovara-backend.postman_collection.json` | Postman API tester |
| `quick-ref.md` | This file |

---

## 🎯 Quick Start Again

```bash
# 1. Install
cd backend && npm install

# 2. Setup
cp .env.example .env
# Edit .env with your credentials

# 3. Run
npm run dev

# 4. Test
curl http://localhost:5000/api/health

# 5. Connect frontend
# Update frontend .env with API_URL
```

---

## 📞 Support Resources

1. **Setup Issues** → See `SETUP.md`
2. **API Questions** → See `API_DOCS.md`
3. **Deployment** → See `DEPLOYMENT.md`
4. **Frontend Connection** → See `FRONTEND_INTEGRATION.md`
5. **Testing** → Import Postman collection

---

**Backend Ready!** 🎉

Everything is set up and documented. Start with `npm run dev` and enjoy!
