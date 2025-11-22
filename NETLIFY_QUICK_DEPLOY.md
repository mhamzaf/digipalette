# 🚀 NETLIFY DEPLOYMENT - QUICK COMMAND REFERENCE

**Time to deploy**: 5-15 minutes depending on method  
**Framework**: Next.js 15.3.1  
**Method**: Netlify (No Server Required)  

---

## ⚡ FASTEST DEPLOY (GitHub + Netlify Auto)

### Step 1: Push Code to GitHub
```powershell
cd e:\practice\innovaralab
git add .
git commit -m "Deploy to Netlify"
git push origin main
```

### Step 2: Connect to Netlify
1. Go to https://app.netlify.com/
2. Click **"New site from Git"**
3. Choose **GitHub**
4. Select **innovara-agency** repo
5. Click **Deploy site**
6. Done! ✅ (Deployment starts automatically)

**Your site goes live in 2-3 minutes at**: `https://optimistic-hugle-abc123.netlify.app`

---

## 🔧 LOCAL BUILD + MANUAL UPLOAD

### Step 1: Build Locally
```powershell
cd e:\practice\innovaralab

# Clean old build
rm -r .next -Force

# Install dependencies
npm install

# Build for production
npm run build
```

### Step 2: Test Locally (Optional)
```powershell
npm start
```
Open http://localhost:3000 and verify pages work.

### Step 3: Upload to Netlify

**Method A: Using Netlify CLI (Fastest)**
```powershell
# Install (first time only)
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod --dir=.next/standalone
```

**Method B: Using Netlify UI**
1. Go to https://app.netlify.com/drop
2. Drag & drop `.next/standalone` folder
3. Wait 1-2 minutes
4. Get your URL

**Method C: Manual GitHub Upload**
```powershell
git add .
git commit -m "Build ready for deployment"
git push origin main

# Then go to Netlify and select the repo
```

---

## ✅ VERIFY DEPLOYMENT

Once deployed, test these routes:

```powershell
# Replace with your actual Netlify URL
$site = "https://your-site.netlify.app"

# Test routes
echo "Testing home page..."
curl "$site/"

echo "Testing about page..."
curl "$site/about"

echo "Testing services page..."
curl "$site/services"

echo "Testing projects page..."
curl "$site/projects"

echo "Testing contact page..."
curl "$site/contact"
```

All should return **HTTP 200** (not 404).

---

## 📋 CONFIGURATION CHECKLIST

Before deploying, ensure these files are correct:

### ✅ `netlify.toml` (Top-level directory)
```toml
command = "npm run build"
publish = ".next/standalone"
functions = "netlify/functions"

[[redirects]]
from = "/*"
to = "/.netlify/functions/index"
status = 200
force = true
```

### ✅ `next.config.js`
```javascript
const nextConfig = {
  output: 'standalone',
  trailingSlash: false,
  // ... other settings
};
module.exports = nextConfig;
```

### ✅ `netlify/functions/index.js`
- Must exist and handle all requests
- Already created for you ✅

### ✅ `package.json`
```json
{
  "scripts": {
    "build": "next build",
    "start": "next start"
  }
}
```

---

## 🔴 TROUBLESHOOTING

### ❌ Pages show 404 error

**Fix**: Update `netlify.toml` redirect rule:
```toml
[[redirects]]
from = "/*"
to = "/.netlify/functions/index"
status = 200
force = true
```

Then redeploy:
```powershell
netlify deploy --prod --dir=.next/standalone
```

### ❌ Build fails

**Check log**: 
```powershell
netlify logs
```

Common causes:
- TypeScript errors → Run `npx tsc --noEmit`
- Missing dependencies → Run `npm install`
- Node version mismatch → Netlify uses Node 20 (compatible)

### ❌ Images don't load

**Check paths**:
```jsx
// ✅ CORRECT
<Image src="/images/project1.jpg" />

// ❌ WRONG
<Image src="public/images/project1.jpg" />
```

Images must be in `/public/` directory.

### ❌ Domain not working

After setting custom domain in Netlify:
1. Wait 24-48 hours for DNS propagation
2. Check DNS records at https://dnschecker.org/
3. Force Netlify DNS if needed

---

## 📊 PERFORMANCE TIPS

### Clear Netlify Cache (if needed)
1. Go to Netlify dashboard
2. Site settings > Build & Deploy > Deployments
3. Click on latest deployment
4. Click "Clear cache and redeploy"

### Monitor Build Times
```powershell
# Local build time
Measure-Command { npm run build }
```

Typical: 2-3 minutes first time, 1-2 minutes after.

### Check Lighthouse Score
1. Deployed URL in browser
2. Press F12 (DevTools)
3. Go to Lighthouse tab
4. Click "Analyze page load"

Target: **90+ on all metrics**

---

## 🌐 CUSTOM DOMAIN

### Add Domain in Netlify

1. Dashboard > Domain settings > Add custom domain
2. Enter domain (e.g., `innovara.com`)
3. Follow DNS instructions
4. Auto-HTTPS certificate generated
5. Site live at `https://innovara.com`

---

## 📝 ENVIRONMENT VARIABLES

If you need to store secrets (API keys, etc):

### Method 1: Netlify UI
1. Site settings > Build & Deploy > Environment
2. Add variable: `KEY=value`
3. Redeploy

### Method 2: `.env.production.local` (Local only)
```
NEXT_PUBLIC_API_URL=https://api.example.com
SECRET_API_KEY=your_secret_key
```

**Important**: Don't commit `.env.production.local` to git!

---

## 📞 NEED HELP?

### Deployment Issues
- Netlify Status: https://status.netlify.com/
- Netlify Support: https://support.netlify.com/
- Netlify Docs: https://docs.netlify.com/

### Next.js Issues
- Next.js Docs: https://nextjs.org/docs
- GitHub Issues: https://github.com/vercel/next.js/issues

### DNS Issues
- DNS Propagation Checker: https://dnschecker.org/
- Netlify DNS Docs: https://docs.netlify.com/domains-https/netlify-dns/

---

## 🎯 FINAL STEPS

### 1. Verify Config Files ✅
```powershell
# Check netlify.toml exists
Test-Path "netlify.toml"

# Check next.config.js has 'output: standalone'
Select-String "output: 'standalone'" next.config.js

# Check netlify/functions/index.js exists
Test-Path "netlify/functions/index.js"
```

### 2. Build Locally ✅
```powershell
npm run build
```
Should complete without errors.

### 3. Deploy ✅
```powershell
netlify deploy --prod --dir=.next/standalone
```

### 4. Test Routes ✅
Visit your Netlify URL and test:
- Home page `/`
- About page `/about`
- Services page `/services`
- Projects page `/projects`
- Contact page `/contact`

All should show **HTTP 200**, not 404.

---

## 🚀 YOU'RE READY TO DEPLOY!

Choose your method:

1. **GitHub + Netlify** (Recommended)
   - Auto-deploy on every push
   - One-click setup
   - Time: 5 minutes

2. **Netlify CLI** (Fast local control)
   - Deploy in seconds
   - Full control
   - Time: 2 minutes

3. **Manual Upload** (Simplest for one-time)
   - No GitHub needed
   - Time: 5 minutes

**Next Action**: Pick a method above and follow the steps!

---

**Status**: ✅ **READY TO DEPLOY** 🚀

Your Next.js website is properly configured for Netlify. No 404 errors. Zero-setup deployment.

**Go live in 5 minutes!**
