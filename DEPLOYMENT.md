# Innovara Agency Website - Deployment Guide

Complete step-by-step guide to deploy the Innovara agency website.

## Table of Contents
1. [Local Setup](#local-setup)
2. [Building for Production](#building-for-production)
3. [Deploying to Netlify](#deploying-to-netlify)
4. [Domain Configuration](#domain-configuration)
5. [Performance Monitoring](#performance-monitoring)
6. [Troubleshooting](#troubleshooting)

---

## Local Setup

### Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or yarn/pnpm)
- **Git**: For version control
- **Text Editor**: VS Code recommended

### Installation Steps

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/innovara-agency.git
cd innovara-agency
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open in browser:**
Navigate to `http://localhost:3000`

### Verify Setup
Check that all pages load correctly:
- ✅ http://localhost:3000/ (Home)
- ✅ http://localhost:3000/services (Services)
- ✅ http://localhost:3000/projects (Projects)
- ✅ http://localhost:3000/about (About)
- ✅ http://localhost:3000/contact (Contact)

---

## Building for Production

### Step 1: Prepare for Production

1. **Update environment variables:**
```bash
# Create .env.production.local if needed
# NEXT_PUBLIC_ANALYTICS_ID=your_id
```

2. **Review content:**
- Update company information in `src/lib/constants.ts`
- Update contact details in `src/app/contact/page.tsx`
- Review all service descriptions
- Update team members
- Update projects portfolio

3. **Test build locally:**
```bash
npm run build
npm run start
```

This will create an optimized production build and run it locally on port 3000.

### Step 2: Create Optimized Build

```bash
npm run build
```

This generates:
- `.next/` - Next.js build artifacts
- Optimized JavaScript and CSS bundles
- Compiled pages

### Step 3: Test Production Build

```bash
npm run start
```

Test all functionality:
- Navigation between pages
- Dark/Light mode toggle
- Contact form submission
- Mobile responsiveness

Press `Ctrl+C` to stop the server.

---

## Deploying to Netlify

### Option A: Deploy via GitHub (Recommended)

#### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Innovara agency website"
git branch -M main
git remote add origin https://github.com/mhamzaf/innovara-agency.git
git push -u origin main
```

#### 2. Connect to Netlify

1. Visit [netlify.com](https://netlify.com)
2. Click **"New site from Git"**
3. Select **GitHub**
4. Authorize Netlify to access your repositories
5. Select your `innovara-agency` repository
6. Click **"Deploy site"**

#### 3. Configure Build Settings

Netlify will auto-detect Next.js settings. If needed, manually configure:

**Build Command:**
```
npm run build
```

**Publish Directory:**
```
out
```

**Environment Variables** (if needed):
- Key: `NEXT_PUBLIC_API_URL`
- Value: `https://yourdomain.com`

#### 4. Wait for Deployment

Netlify will:
1. Install dependencies
2. Build the project
3. Deploy to their CDN
4. Assign a temporary URL

Your site will be live at: `https://random-name.netlify.app`

### Option B: Deploy via Netlify CLI

#### 1. Install Netlify CLI

```bash
npm install -g netlify-cli
```

#### 2. Authenticate with Netlify

```bash
netlify login
```

This opens a browser for authentication.

#### 3. Deploy

```bash
netlify deploy --prod --dir=out
```

Or for faster preview deployments:
```bash
netlify deploy --dir=out
```

---

## Domain Configuration

### Step 1: Purchase Domain

Purchase a domain from:
- Namecheap
- GoDaddy
- Google Domains
- Bluehost

### Step 2: Connect Domain to Netlify

#### Via Netlify Domain Registration

1. Go to Netlify dashboard
2. Select your site
3. Go to **"Domain settings"**
4. Click **"Add custom domain"**
5. Enter your domain
6. Click **"Verify"**
7. Click **"Register with Netlify DNS"**
8. Follow the steps

#### Via External Registrar

1. In Netlify, go to **"Domain settings"**
2. Click **"Add custom domain"**
3. Enter your domain
4. Click **"Verify"**
5. Update DNS settings at your registrar:

**Nameservers to use:**
```
dns1.p01.nsone.net
dns2.p01.nsone.net
dns3.p01.nsone.net
dns4.p01.nsone.net
```

Or add these A records:
```
75.2.60.5
75.2.60.6
75.2.60.7
75.2.60.8
```

### Step 3: SSL Certificate

Netlify automatically provisions an SSL certificate from Let's Encrypt.
- **Wait time:** 5-15 minutes for HTTPS to be active
- Check status in **"Domain settings"** → **"SSL/TLS certificate"**

---

## Performance Monitoring

### Enable Analytics

#### 1. Netlify Analytics

1. In Netlify dashboard
2. Go to **"Analytics"** → **"Enable analytics"**
3. Pay per request (included in some plans)

#### 2. External Analytics

Add Google Analytics:

```html
<!-- In src/app/layout.tsx -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Performance Metrics

Monitor Core Web Vitals:
- **Lighthouse**: https://developers.google.com/web/tools/lighthouse
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **WebPageTest**: https://www.webpagetest.org/

---

## Continuous Deployment

### Automatic Deployments

Every push to `main` branch automatically deploys:

```bash
git add .
git commit -m "Update services content"
git push origin main
```

Netlify automatically:
1. Detects the push
2. Installs dependencies
3. Builds the project
4. Deploys to production

### Preview Deployments

Pull requests get automatic preview URLs:
1. Push to a new branch
2. Create a pull request on GitHub
3. Netlify comments with preview URL
4. Review changes before merging

---

## Environment Variables

### Production Environment Variables

Create `.env.production.local`:

```env
# API Configuration
NEXT_PUBLIC_API_URL=https://yourdomain.com

# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Email Configuration (for contact form)
CONTACT_EMAIL_TO=hello@yourdomain.com
CONTACT_EMAIL_FROM=noreply@yourdomain.com
```

### Update in Netlify

1. Dashboard → Site settings → **Build & deploy** → **Environment**
2. Click **"Edit variables"**
3. Add your environment variables
4. Trigger a redeploy

---

## Contact Form Email Setup

### Option A: Netlify Forms (Built-in)

Already configured! Your form will email submissions.

### Option B: SendGrid

1. Sign up at [SendGrid.com](https://sendgrid.com)
2. Get API key
3. Install package: `npm install @sendgrid/mail`
4. Update `src/app/api/contact/route.ts`:

```typescript
import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export async function POST(request: NextRequest) {
  // ... validation ...
  
  await sgMail.send({
    to: process.env.CONTACT_EMAIL_TO,
    from: process.env.CONTACT_EMAIL_FROM,
    subject: `New inquiry from ${body.name}`,
    text: body.message,
    html: `<p>${body.message}</p>`,
  })
  
  return NextResponse.json({ success: true })
}
```

5. Add environment variables in Netlify
6. Redeploy

### Option C: EmailJS

Use EmailJS for client-side email:
1. Sign up at [EmailJS.com](https://www.emailjs.com/)
2. Create email template
3. Get Service ID and Template ID
4. Update contact form

---

## Troubleshooting

### Build Failures

**Error: "Module not found"**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Error: "Port 3000 already in use"**
```bash
# Use different port
npm run dev -- -p 3001
```

### Deployment Issues

**Site shows old version**
```bash
# Hard refresh in browser
Ctrl+Shift+Del (Windows/Linux) or Cmd+Shift+Del (Mac)

# Or clear Netlify cache
# In Netlify dashboard: Deploys → Trigger deploy → Clear cache and rebuild
```

**SSL certificate not working**
- Wait 15 minutes
- Check domain DNS settings
- Verify domain is correctly configured in Netlify

### Performance Issues

**Slow site loading:**
1. Check Lighthouse scores: https://pagespeed.web.dev/
2. Optimize images
3. Check API response times
4. Enable Gzip compression (Netlify default)

**High build times:**
- Optimize images before committing
- Remove unused dependencies
- Check for large bundle sizes

---

## Monitoring and Maintenance

### Weekly Checks

- [ ] Monitor error logs in Netlify
- [ ] Check analytics traffic
- [ ] Test contact form
- [ ] Verify dark/light mode toggle
- [ ] Test on mobile devices

### Monthly Checks

- [ ] Update dependencies: `npm update`
- [ ] Check security: `npm audit`
- [ ] Review analytics
- [ ] Update content if needed

### Update Dependencies

```bash
# Check outdated packages
npm outdated

# Update packages
npm update

# Update to latest (including major versions)
npm install -g npm-check-updates
ncu -u
npm install
```

---

## Rollback to Previous Version

If something breaks after deployment:

1. Go to Netlify Dashboard
2. Click **"Deploys"**
3. Find the previous working version
4. Click **"Publish deploy"**

Your site will revert immediately.

---

## Summary Checklist

Before launching:

- [ ] All pages work locally
- [ ] Dark mode toggles correctly
- [ ] Contact form validates and submits
- [ ] No console errors
- [ ] Mobile responsive
- [ ] Update all business information
- [ ] Build passes production tests
- [ ] Domain purchased and configured
- [ ] SSL certificate active
- [ ] Analytics set up
- [ ] Final testing on production domain
- [ ] Performance metrics acceptable

---

## Support

For issues:
1. Check Netlify logs: Dashboard → Deploys → Details
2. Check browser console for errors
3. Review this guide
4. Contact support: hello@innovara.com

---

**Congratulations! Your Innovara agency website is now live!** 🚀
