# 🚀 Innovara Backend - Installation & Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Running the Server](#running-the-server)
6. [Verification](#verification)

---

## Prerequisites

- **Node.js** v18.0.0 or higher
- **npm** v9.0.0 or higher
- **MongoDB Atlas** account (free tier available)
- **Cloudinary** account (for image uploads)
- **Gmail account** with App Password (for email)
- **Redis** (optional, but recommended for caching)

---

## Installation

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all packages from `package.json`:
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcryptjs**: Password hashing
- **zod**: Data validation
- **nodemailer**: Email service
- **cloudinary**: Image uploads
- **redis**: Caching
- **cors**: Cross-origin requests
- **helmet**: Security headers
- **morgan**: Request logging
- **express-rate-limit**: Rate limiting

### 3. Verify Installation

```bash
npm list
```

Should show all dependencies installed successfully.

---

## Environment Configuration

### 1. Create Environment File

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 2. Fill in Required Variables

Open `.env` and update:

#### Database
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/innovara_db
```

#### JWT
```env
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_EXPIRY=7d
JWT_REFRESH_EXPIRY=30d
```

#### Email (Gmail SMTP)
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_char_app_password
CONTACT_EMAIL_TO=admin@innovara.com
```

#### Cloudinary
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### Server
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## Database Setup

### MongoDB Atlas Setup

1. **Go to MongoDB Atlas**: https://www.mongodb.com/cloud/atlas

2. **Create a Free Account**

3. **Create a New Project**
   - Click "Create Project"
   - Name: "Innovara"

4. **Create a Cluster**
   - Click "Build a Database"
   - Select "Free" tier
   - Cloud Provider: AWS
   - Region: Choose closest to you
   - Cluster Name: "innovara-cluster"
   - Click "Create"

5. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: Choose one
   - Password: Generate secure password
   - Grant: "Atlas admin"
   - Click "Add User"

6. **Get Connection String**
   - Go to "Databases" → Your cluster
   - Click "Connect"
   - Select "Drivers" → "Node.js"
   - Copy connection string
   - Replace `<username>` and `<password>` with your credentials

7. **Whitelist IP Address**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (for development)
   - For production, use your server IP

8. **Update .env**
```env
MONGODB_URI=mongodb+srv://youruser:yourpassword@innovara-cluster.mongodb.net/innovara_db?retryWrites=true&w=majority
```

### Local MongoDB (Alternative)

If you prefer local MongoDB:

1. **Install MongoDB Community Edition**: https://www.mongodb.com/try/download/community

2. **Start MongoDB Service**

3. **Update .env**
```env
MONGODB_URI=mongodb://localhost:27017/innovara_db
```

---

## Email Setup (Nodemailer)

### Gmail App Password

1. Go to your **Google Account**: https://myaccount.google.com/

2. Enable **2-Step Verification** (Security → 2-Step Verification)

3. Go to **App Passwords** (Security → App passwords)

4. Select: App: "Mail" → Device: "Windows/Mac/Linux"

5. Generate and copy the 16-character password

6. Update `.env`:
```env
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_16_char_password
CONTACT_EMAIL_TO=admin@innovara.com
```

---

## Cloudinary Setup

1. **Sign up**: https://cloudinary.com/

2. **Go to Dashboard**

3. Copy your credentials:
   - Cloud Name
   - API Key
   - API Secret

4. Update `.env`:
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## Redis Setup (Optional)

### Local Redis

1. **Install Redis**: https://redis.io/download

2. **Start Redis Server**:
   ```bash
   redis-server
   ```

3. **Update .env**:
   ```env
   REDIS_URL=redis://localhost:6379
   ```

### Cloud Redis

1. **Use Redis Cloud**: https://redis.com/cloud/

2. **Create Free Database**

3. **Get Connection String**

4. **Update .env**:
   ```env
   REDIS_URL=redis://:password@host:port
   ```

---

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

Should output:
```
🚀 Server running on http://localhost:5000
📚 API Documentation: http://localhost:5000/api
📊 Health Check: http://localhost:5000/api/health
🌍 Frontend URL: http://localhost:3000
🔑 Node Environment: development
```

### Production Mode

```bash
npm run start
```

---

## Verification

### 1. Check Server Health

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### 2. Test Database Connection

If you see "✅ MongoDB Connected" in console, database is connected.

### 3. Test Redis Connection

If you see "✅ Redis Connected" in console, Redis is connected.

### 4. Create Admin Account

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@innovara.com",
    "password": "securepassword123"
  }'
```

### 5. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@innovara.com",
    "password": "securepassword123"
  }'
```

Expected response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "accessToken": "eyJhbGc...",
    "refreshToken": "eyJhbGc...",
    "email": "admin@innovara.com"
  }
}
```

---

## Common Issues

### Port Already in Use

```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Fails

- Check `.env` for correct URI
- Verify IP is whitelisted in MongoDB Atlas
- Check username and password
- Test connection: `ping cluster.mongodb.net`

### Email Not Sending

- Verify Gmail App Password (not regular password)
- Check CONTACT_EMAIL_TO is set
- Enable "Less secure apps" if not using App Password
- Check email logs

### Cloudinary Upload Fails

- Verify API credentials
- Check file size < 10MB
- Test upload in Cloudinary dashboard

---

## Next Steps

1. ✅ Start the server (`npm run dev`)
2. ✅ Use Postman collection to test APIs
3. ✅ Connect frontend to backend
4. ✅ Create seed data
5. ✅ Deploy to Render.com

---

**Setup Complete!** 🎉
