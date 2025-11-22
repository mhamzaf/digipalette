# Quick Start Guide

## 5-Minute Setup

### Step 1: Install Dependencies (2 minutes)
```bash
npm install
```

### Step 2: Start Development Server (30 seconds)
```bash
npm run dev
```

### Step 3: Open Browser
Visit `http://localhost:3000`

### Step 4: Customize Content
Edit `src/lib/constants.ts` to update:
- Services
- Projects
- Team members
- Testimonials

### Step 5: Customize Styles
Edit `tailwind.config.ts` to change colors

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Home page |
| `src/app/services/page.tsx` | Services listing |
| `src/app/projects/page.tsx` | Projects portfolio |
| `src/app/about/page.tsx` | About company |
| `src/app/contact/page.tsx` | Contact form |
| `src/lib/constants.ts` | All text content |
| `tailwind.config.ts` | Colors and theme |
| `src/globals.css` | Global styles |

## Common Tasks

### Update Company Name
Edit `src/lib/constants.ts` and `src/components/layout/Header.tsx`

### Change Logo
Replace the "I" in Header component with your logo

### Update Colors
Edit `tailwind.config.ts`:
```javascript
colors: {
  primary: {
    900: '#YOUR_COLOR_1',
    800: '#YOUR_COLOR_2',
    700: '#YOUR_COLOR_3',
  },
}
```

### Add New Service
1. Add to `SERVICES` array in `src/lib/constants.ts`
2. Add FAQ to `FAQS` object
3. Service page auto-generates

### Add Team Member
Add to `TEAM_MEMBERS` array in `src/lib/constants.ts`

### Update Contact Info
Edit `src/app/contact/page.tsx` and `src/components/layout/Footer.tsx`

## Build Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Export static HTML
npm run export

# Lint code
npm run lint
```

## Deployment in 1 Minute

```bash
# Push to GitHub
git push origin main

# Then in Netlify:
# 1. Connect your GitHub repo
# 2. Netlify auto-deploys on every push
```

## Features Already Included

✅ Dark/Light mode
✅ Fully responsive
✅ All animations ready
✅ Contact form API route
✅ SEO optimized
✅ Mobile friendly
✅ Performance optimized
✅ Accessibility built-in

## Troubleshooting

**Port 3000 in use?**
```bash
npm run dev -- -p 3001
```

**Module errors?**
```bash
rm -rf node_modules .next
npm install
npm run dev
```

**Need help?**
Check README.md or DEPLOYMENT.md

## Next Steps

1. ✅ Run locally
2. ✅ Customize content
3. ✅ Update colors
4. ✅ Build for production
5. ✅ Deploy to Netlify

Done! Your agency website is ready to impress clients. 🚀
