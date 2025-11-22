# 🚀 Innovara Backend - Complete Deployment Guide

## Deployment Platforms

This guide covers deployment to:
1. **Render.com** (Recommended - simplest)
2. **Railway.app** (Alternative)
3. **AWS EC2** (Advanced)

---

## 🎯 Option 1: Deploy to Render.com (RECOMMENDED)

### Prerequisites
- Render.com account (free tier)
- GitHub account
- GitHub repository with backend code

### Step 1: Prepare Repository

1. **Push backend to GitHub**
```bash
cd backend
git init
git add .
git commit -m "Initial backend commit"
git branch -M main
git remote add origin https://github.com/yourusername/innovara-backend.git
git push -u origin main
```

### Step 2: Create Render Service

1. **Go to Render**: https://render.com/

2. **Sign up** with GitHub

3. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Select your GitHub repository
   - Name: `innovara-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm run start`

4. **Configure Environment**
   - Click "Advanced" (before creating)
   - Add environment variables from `.env`:

   ```
   MONGODB_URI=mongodb+srv://...
   JWT_SECRET=your_secret_key
   JWT_REFRESH_SECRET=your_refresh_secret
   EMAIL_USER=your@gmail.com
   EMAIL_PASSWORD=app_password
   CONTACT_EMAIL_TO=admin@innovara.com
   CLOUDINARY_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
   REDIS_URL=redis://default:password@host:port
   PORT=5000
   NODE_ENV=production
   FRONTEND_URL=https://yourdomain.com
   ```

5. **Create Service**
   - Click "Create Web Service"
   - Wait for build to complete (2-5 minutes)
   - You'll get a URL like: `https://innovara-backend.onrender.com`

### Step 3: Test Deployment

```bash
curl https://innovara-backend.onrender.com/api/health
```

Should return:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Step 4: Add Custom Domain (Optional)

1. **Go to Service Settings**

2. **Add Custom Domain**
   - Domain: `api.yourdomain.com`
   - Update DNS records at your domain registrar

3. **SSL Certificate** auto-generated

### Important Notes

- **Free tier goes to sleep** after 15 min inactivity
- **Upgrade to Starter Plan** ($7/month) to avoid sleep
- **Auto-deploys** on GitHub push (main branch)

---

## 🚂 Option 2: Deploy to Railway.app

### Prerequisites
- Railway.app account
- GitHub account

### Step 1: Create Railway Project

1. **Go to Railway**: https://railway.app/

2. **Sign up** with GitHub

3. **Create New Project**
   - Click "Create Project"
   - Select "Deploy from GitHub repo"
   - Authorize Railway
   - Select `innovara-backend` repo

### Step 2: Configure Environment

1. **Add Variables**
   - Click "Variables" tab
   - Add all environment variables

2. **Add Services**
   - Add MongoDB Atlas connection
   - Add Redis (optional)

### Step 3: Deploy

Railway auto-deploys on GitHub push

Get URL: `https://your-service.railway.app`

---

## 🌍 Option 3: Deploy to AWS EC2

### Prerequisites
- AWS account
- EC2 instance (Ubuntu 20.04 or higher)
- SSH access to instance

### Step 1: Launch EC2 Instance

1. **Go to AWS Console**: https://console.aws.amazon.com/

2. **Create Instance**
   - AMI: Ubuntu 20.04 LTS
   - Instance Type: t2.micro (free tier eligible)
   - Storage: 30 GB
   - Security Group: Allow SSH (22), HTTP (80), HTTPS (443)

3. **Connect to Instance**
```bash
ssh -i your-key.pem ubuntu@your-ec2-public-ip
```

### Step 2: Setup Server

```bash
# Update system
sudo apt update
sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2 (process manager)
sudo npm install -g pm2

# Install Nginx (reverse proxy)
sudo apt install -y nginx

# Install certbot (SSL)
sudo apt install -y certbot python3-certbot-nginx
```

### Step 3: Clone and Setup Application

```bash
# Clone repository
git clone https://github.com/yourusername/innovara-backend.git
cd innovara-backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Edit .env with your credentials
nano .env

# Start with PM2
pm2 start src/server.js --name "innovara-api"
pm2 startup
pm2 save
```

### Step 4: Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/default
```

Add:
```nginx
server {
    listen 80 default_server;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Test nginx config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx
```

### Step 5: Setup SSL Certificate

```bash
sudo certbot --nginx -d api.yourdomain.com
```

### Step 6: Setup Auto-updates

```bash
# Create update script
nano ~/update-api.sh
```

```bash
#!/bin/bash
cd ~/innovara-backend
git pull origin main
npm install
pm2 restart innovara-api
```

```bash
chmod +x ~/update-api.sh

# Add to crontab (daily update)
crontab -e
# Add: 0 2 * * * ~/update-api.sh
```

---

## 📊 MongoDB Atlas Production Setup

### 1. Upgrade Cluster

- Go to MongoDB Atlas
- Click your cluster
- Click "Upgrade" (if on M0 free tier)
- Choose at least M2 tier (~$15/month)

### 2. Configure Backup

- Go to "Backup" → "Enable Backup"
- Set backup frequency to daily
- Keep 7-day retention

### 3. Enable Monitoring

- Go to "Monitoring" tab
- Enable Performance Monitoring
- Set alerts for:
  - High CPU usage (> 80%)
  - High memory usage (> 80%)
  - Connection count spike

### 4. Security

- Go to "Network Access"
- Remove "Allow from anywhere"
- Add specific IPs of your servers

---

## 🔍 Environment Variables for Production

```env
# ===== PRODUCTION =====

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://prod_user:prod_password@prod-cluster.mongodb.net/innovara_prod?retryWrites=true&w=majority

# JWT (use strong random strings)
JWT_SECRET=generate_with_: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_REFRESH_SECRET=generate_with_: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Email (use verified email service)
EMAIL_USER=noreply@yourdomain.com
EMAIL_PASSWORD=your_app_password
CONTACT_EMAIL_TO=admin@yourdomain.com

# Cloudinary (production account)
CLOUDINARY_CLOUD_NAME=your_prod_cloud
CLOUDINARY_API_KEY=your_prod_key
CLOUDINARY_API_SECRET=your_prod_secret

# Redis (production Redis)
REDIS_URL=redis://:prod_password@prod-redis-host:6379

# Server
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

---

## 📈 Performance Optimization

### 1. Enable Gzip Compression

Already enabled in Express configuration

### 2. Add CDN for Static Files

Use Cloudinary for all image uploads (already configured)

### 3. Database Indexing

Indexes are already created in models:
- Service: `slug` index
- Project: `slug`, `category` indexes
- Blog: `slug`, `category`, `tags` indexes
- Contact: `email`, `status`, `createdAt` indexes

### 4. Redis Caching

Public endpoints cached for:
- Services: 1 hour
- Projects: 1 hour
- Testimonials: 1 hour
- Blog: 30 minutes

### 5. Request Logging

Morgan logs all requests in production

Monitor:
- Response times
- Error rates
- Request volume

---

## 📊 Monitoring & Logging

### Using PM2 (for EC2)

```bash
# Monitor in real-time
pm2 monit

# View logs
pm2 logs innovara-api

# Email alerts
pm2 install pm2-auto-pull
pm2 install pm2-logrotate
```

### Using Render Dashboard

- Go to Render Service
- View "Logs" in real-time
- Get metrics on CPU/Memory

### Using CloudWatch (for AWS)

```bash
# Install CloudWatch agent
sudo /opt/aws/amazon/amazon-cloudwatch-agent/bin/amazon-cloudwatch-agent-ctl \
  -a fetch-config \
  -m ec2 \
  -s
```

---

## 🔒 Security Checklist

- [x] Use HTTPS/SSL certificates
- [x] Set strong JWT secrets (32+ chars)
- [x] Rate limiting enabled
- [x] CORS configured for frontend only
- [x] Helmet.js for security headers
- [x] Environment variables not in code
- [x] MongoDB user with minimal permissions
- [x] Email credentials using app passwords
- [x] Cloudinary API secret not exposed
- [x] Admin authentication required for endpoints

### Additional Security

1. **Keep dependencies updated**
```bash
npm audit
npm update
```

2. **Use HTTPS only**
```bash
# Redirect HTTP to HTTPS
const https = true; // in production
```

3. **Monitor for threats**
- Set up alerts in MongoDB
- Monitor API error rates
- Track unusual access patterns

---

## 🚨 Troubleshooting Deployment

### Service won't start

Check logs:
```bash
pm2 logs innovara-api
# or
# Check Render logs
```

Common issues:
- Missing environment variables
- MongoDB connection string error
- Port already in use

### High Memory Usage

- Check for memory leaks in logs
- Restart service periodically
- Upgrade server tier

### Slow Response Times

- Check MongoDB query performance
- Verify Redis is connected
- Check network latency

### Database Errors

- Verify MongoDB connection string
- Check IP whitelist
- Verify credentials
- Check disk space

---

## 📋 Pre-Deployment Checklist

- [ ] Test locally with `npm run dev`
- [ ] Run linter: `npm run lint` (if configured)
- [ ] Environment variables configured
- [ ] MongoDB Atlas backup enabled
- [ ] Email service tested
- [ ] Cloudinary tested
- [ ] Redis connection verified (optional)
- [ ] GitHub repository up to date
- [ ] CORS origin set to frontend URL
- [ ] Rate limiting configured
- [ ] SSL certificate ready
- [ ] Domain DNS configured

---

## 🎉 Post-Deployment

1. **Test all endpoints**
   - Run Postman collection against production URL
   - Test each API endpoint

2. **Monitor logs**
   - Check for errors
   - Monitor response times

3. **Setup alerts**
   - CPU/Memory usage
   - Error rates
   - Database connection issues

4. **Backup verification**
   - Test MongoDB backup
   - Verify backup schedule

5. **Documentation**
   - Update API documentation
   - Share production URL with frontend team

---

## 🔗 Connect Frontend to Backend

Update frontend `.env`:
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

Update frontend API calls:
```javascript
const API_BASE = process.env.NEXT_PUBLIC_API_URL
const response = await fetch(`${API_BASE}/api/services`)
```

---

**Deployment Complete!** 🎊

Need help? Check logs and error messages for debugging.
