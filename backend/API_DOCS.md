# 🔌 Innovara Backend - API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.yourdomain.com/api
```

## Authentication
Most admin endpoints require JWT token in the header:
```
Authorization: Bearer <access_token>
```

---

## 📚 API Endpoints

### 🔐 Authentication Endpoints

#### 1. Register Admin
**POST** `/auth/register`

```json
{
  "email": "admin@innovara.com",
  "password": "securepassword"
}
```

Response:
```json
{
  "success": true,
  "message": "Admin registered successfully",
  "data": {
    "id": "123abc",
    "email": "admin@innovara.com",
    "name": "Admin"
  }
}
```

---

#### 2. Login
**POST** `/auth/login`

```json
{
  "email": "admin@innovara.com",
  "password": "securepassword"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "123abc",
    "email": "admin@innovara.com",
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

---

#### 3. Refresh Token
**POST** `/auth/refresh-token`

```json
{
  "refreshToken": "eyJhbGc..."
}
```

---

#### 4. Get Profile
**GET** `/auth/profile`

Headers:
```
Authorization: Bearer <access_token>
```

---

#### 5. Change Password
**POST** `/auth/change-password`

```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword",
  "confirmPassword": "newpassword"
}
```

---

#### 6. Logout
**POST** `/auth/logout`

```json
{
  "refreshToken": "eyJhbGc..."
}
```

---

### 🛠 Services Endpoints

#### 1. Get All Services (Public)
**GET** `/services`

Response:
```json
{
  "success": true,
  "data": [
    {
      "_id": "123",
      "title": "Web Development",
      "slug": "web-development",
      "description": "...",
      "icon": "Code",
      "features": [
        {
          "title": "Feature 1",
          "description": "Description"
        }
      ]
    }
  ]
}
```

---

#### 2. Get Service by Slug (Public)
**GET** `/services/:slug`

Example: `/services/web-development`

---

#### 3. Create Service (Admin)
**POST** `/services`

Headers:
```
Authorization: Bearer <access_token>
```

```json
{
  "title": "Web Development",
  "slug": "web-development",
  "description": "Full description",
  "shortDescription": "Short desc < 160 chars",
  "icon": "Code",
  "features": [
    {
      "title": "Feature 1",
      "description": "Description"
    }
  ],
  "pricing": {
    "startingPrice": 5000
  },
  "timeframe": {
    "duration": 4,
    "unit": "weeks"
  }
}
```

---

#### 4. Update Service (Admin)
**PUT** `/services/:id`

Same as create, fields are optional

---

#### 5. Delete Service (Admin)
**DELETE** `/services/:id`

---

### 📦 Projects Endpoints

#### 1. Get All Projects (Public)
**GET** `/projects`

Query params:
- `category` - filter by category
- `featured` - true/false for featured only
- `page` - pagination (default 1)
- `limit` - items per page (default 10)

---

#### 2. Get Project by Slug (Public)
**GET** `/projects/:slug`

---

#### 3. Create Project (Admin)
**POST** `/projects`

```json
{
  "title": "Project Name",
  "slug": "project-name",
  "description": "Full project description",
  "category": "Web Development",
  "technologies": ["React", "Node.js", "MongoDB"],
  "client": {
    "name": "Client Name",
    "industry": "Tech"
  },
  "year": 2024
}
```

---

#### 4. Update Project (Admin)
**PUT** `/projects/:id`

---

#### 5. Delete Project (Admin)
**DELETE** `/projects/:id`

---

#### 6. Get Project Categories (Public)
**GET** `/projects/categories`

---

### 💬 Testimonials Endpoints

#### 1. Get All Testimonials (Public)
**GET** `/testimonials`

Query params:
- `featured` - true/false for featured only

---

#### 2. Create Testimonial (Admin)
**POST** `/testimonials`

```json
{
  "name": "John Doe",
  "role": "CEO",
  "company": "Tech Corp",
  "message": "Great service...",
  "rating": 5
}
```

---

#### 3. Update Testimonial (Admin)
**PUT** `/testimonials/:id`

---

#### 4. Delete Testimonial (Admin)
**DELETE** `/testimonials/:id`

---

### 📝 Blog Endpoints

#### 1. Get All Blog Posts (Public)
**GET** `/blog`

Query params:
- `category` - filter by category
- `tags` - comma-separated tags
- `featured` - true/false
- `page` - pagination (default 1)
- `limit` - items per page (default 10)

---

#### 2. Get Blog Post by Slug (Public)
**GET** `/blog/:slug`

---

#### 3. Create Blog Post (Admin)
**POST** `/blog`

```json
{
  "title": "Blog Title",
  "slug": "blog-title",
  "content": "Full markdown content",
  "excerpt": "Short excerpt < 160 chars",
  "category": "Technology",
  "tags": ["react", "nodejs"],
  "author": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "published": true
}
```

---

#### 4. Update Blog Post (Admin)
**PUT** `/blog/:id`

---

#### 5. Delete Blog Post (Admin)
**DELETE** `/blog/:id`

---

#### 6. Get Blog Categories (Public)
**GET** `/blog/categories`

---

#### 7. Get All Tags (Public)
**GET** `/blog/tags`

---

### 📧 Contact Endpoints

#### 1. Submit Contact Form (Public)
**POST** `/contact`

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "service": "Web Development",
  "message": "I am interested in...",
  "phone": "+1234567890",
  "company": "My Company",
  "budget": "$5000-10000",
  "timeline": "1-2 months"
}
```

Response:
```json
{
  "success": true,
  "message": "Your message has been sent successfully!",
  "data": {
    "id": "123abc"
  }
}
```

---

#### 2. Get All Contacts (Admin)
**GET** `/contact/admin/list`

Query params:
- `status` - new, read, replied, archived
- `search` - search by name/email/message
- `page` - pagination
- `limit` - items per page

---

#### 3. Get Single Contact (Admin)
**GET** `/contact/admin/:id`

Marks contact as read

---

#### 4. Update Contact Status (Admin)
**PUT** `/contact/admin/:id`

```json
{
  "status": "replied",
  "notes": "Sent proposal",
  "assignedTo": "admin_id"
}
```

---

#### 5. Delete Contact (Admin)
**DELETE** `/contact/admin/:id`

---

#### 6. Get Contact Statistics (Admin)
**GET** `/contact/admin/stats`

Returns count by status

---

#### 7. Archive Multiple Contacts (Admin)
**POST** `/contact/admin/bulk/archive`

```json
{
  "ids": ["id1", "id2", "id3"]
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Success |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid data |
| 401 | Unauthorized - No/invalid token |
| 403 | Forbidden - Access denied |
| 404 | Not Found - Resource doesn't exist |
| 429 | Too Many Requests - Rate limited |
| 500 | Server Error - Internal error |

---

## Error Response Format

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "errors": {
    "email": "Invalid email address",
    "password": "Password must be at least 6 characters"
  }
}
```

---

## Rate Limiting

- **General endpoints**: 100 requests per 15 minutes
- **Login/Register**: 5 attempts per 15 minutes

---

## Caching Strategy

Redis caching for:
- All public GET endpoints (1-2 hour TTL)
- Cache invalidates on CREATE/UPDATE/DELETE

---

## Example Requests

### Create Service

```bash
curl -X POST http://localhost:5000/api/services \
  -H "Authorization: Bearer eyJhbGc..." \
  -H "Content-Type: application/json" \
  -d '{
    "title": "UI/UX Design",
    "slug": "ui-ux-design",
    "description": "Beautiful user interfaces...",
    "shortDescription": "UI/UX design services",
    "icon": "Palette",
    "features": [
      {
        "title": "Wireframing",
        "description": "Professional wireframes"
      }
    ],
    "pricing": {
      "startingPrice": 3000
    },
    "timeframe": {
      "duration": 2,
      "unit": "weeks"
    }
  }'
```

### Get All Services

```bash
curl http://localhost:5000/api/services
```

### Submit Contact Form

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

## Postman Collection

Import the included `innovara-backend.postman_collection.json` for all API requests.

---

**Happy API Development!** 🚀
