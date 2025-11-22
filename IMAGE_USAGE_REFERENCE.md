# 🖼️ Image Usage Reference Guide
## Complete Map of Where Images Go and How to Replace Them

**Last Updated**: November 16, 2025  
**Purpose**: Quick reference for all image locations in the Innovara website

---

## 📍 Home Page Image Locations

### 1. Hero Banner (Optional Background Image)

**Location in Code**: `src/app/page.tsx` - Hero Section

**Current Implementation**: No background image (uses animated gradient blobs)

**To Add Banner Image**:
```tsx
// Add after line 53 (after animated background divs)
<div className="absolute inset-0 z-0">
  <Image 
    src="/images/hero/hero-banner.jpg"
    alt="Hero background"
    fill
    className="object-cover opacity-20 dark:opacity-10"
    priority
  />
</div>
```

**Recommended Image**:
- Size: 1920x1080px minimum
- Aspect ratio: 16:9 or wider
- Type: Modern office, technology, or abstract
- Opacity: 20% (light mode) or 10% (dark mode)

---

### 2. Projects Section Images

**Location**: `src/app/page.tsx` - Featured Projects Section (lines ~320-360)

**Current Images Used**:

#### Project 1: E-Commerce Platform
```tsx
image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=400&fit=crop'
```
**To Replace with Local Image**:
```tsx
image: '/images/projects/ecommerce-platform.jpg'
```
**Upload to**: `/public/images/projects/ecommerce-platform.jpg`

#### Project 2: Analytics Dashboard
```tsx
image: 'https://images.unsplash.com/photo-1460925895917-aef4c720b60c?w=600&h=400&fit=crop'
```
**To Replace with Local Image**:
```tsx
image: '/images/projects/analytics-dashboard.jpg'
```
**Upload to**: `/public/images/projects/analytics-dashboard.jpg`

#### Project 3: Mobile App
```tsx
image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=400&fit=crop'
```
**To Replace with Local Image**:
```tsx
image: '/images/projects/mobile-app.jpg'
```
**Upload to**: `/public/images/projects/mobile-app.jpg`

**Recommended Image Specifications**:
- **Dimensions**: 600x400px (3:2 aspect ratio)
- **File Size**: < 200KB each
- **Format**: JPG or WebP
- **Content**: Project screenshots, mockups, or completed work demos

---

### 3. Testimonials Section Images

**Location**: `src/app/page.tsx` - Testimonials Section (lines ~420-460)

**Current Images Used**:

#### Testimonial 1: John Smith
```tsx
image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
```
**To Replace**:
```tsx
image: '/images/testimonials/john-smith.jpg'
```

#### Testimonial 2: Sarah Johnson
```tsx
image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
```
**To Replace**:
```tsx
image: '/images/testimonials/sarah-johnson.jpg'
```

#### Testimonial 3: Mike Davis
```tsx
image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
```
**To Replace**:
```tsx
image: '/images/testimonials/mike-davis.jpg'
```

**Recommended Image Specifications**:
- **Dimensions**: 100x100px (square)
- **File Size**: < 50KB each
- **Format**: JPG or PNG
- **Content**: Professional headshots of clients/team

---

## 📍 About Page Image Locations

### Team Member Images

**Location**: `src/app/about/page.tsx` - Team Section (lines ~200-260)

**Current Implementation**: Uses emoji placeholders (`member.image`)

**Team Members**:
```tsx
TEAM_MEMBERS (from src/lib/constants.ts):
- ID: 1, Image: "💼" (placeholder)
- ID: 2, Image: "👨‍💻" (placeholder)
- ID: 3, Image: "👩‍💼" (placeholder)
- ID: 4, Image: "🧑‍💻" (placeholder)
```

**To Replace Emojis with Real Photos**:

**Option 1**: Update constants.ts
```tsx
// In src/lib/constants.ts
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Alex Johnson',
    role: 'CEO & Founder',
    bio: '...',
    image: '/images/team/alex-johnson.jpg'  // Change from emoji to path
  },
  // ...
]
```

**Option 2**: Update the component
```tsx
// In src/app/about/page.tsx - Team Section
<div className="relative h-64 md:h-72 bg-gradient-to-br">
  <Image
    src={member.image.startsWith('/') ? member.image : '/images/team/placeholder.jpg'}
    alt={member.name}
    fill
    className="object-cover"
  />
</div>
```

**Recommended Image Specifications**:
- **Dimensions**: 400x500px (portrait) or 300x300px (square)
- **File Size**: < 150KB each
- **Format**: JPG or PNG
- **Content**: Professional headshots, well-lit, uniform background

**To Upload**:
1. Take professional team member photos
2. Crop to 400x500px (portrait)
3. Compress with TinyPNG
4. Save as `/public/images/team/member-name.jpg`

---

## 📍 Services Page Image Locations

**Location**: `src/app/services/page.tsx`

**Current Implementation**: Service cards use Lucide icons (not images)

**To Add Service Images**:

```tsx
// Add after line 45 (after service title)
<div className="relative h-48 mb-4 rounded-lg overflow-hidden">
  <Image
    src={`/images/services/${service.slug}.jpg`}
    alt={service.title}
    fill
    className="object-cover"
  />
</div>
```

**Service Images Needed**:
1. **Web Development** → `/images/services/web-development.jpg`
2. **Mobile Apps** → `/images/services/mobile-apps.jpg`
3. **UI/UX Design** → `/images/services/ui-ux-design.jpg`
4. **Digital Marketing** → `/images/services/digital-marketing.jpg`
5. **Performance** → `/images/services/performance.jpg`
6. **Analytics** → `/images/services/analytics.jpg`

**Recommended Image Specifications**:
- **Dimensions**: 400x300px (4:3 aspect ratio)
- **File Size**: < 150KB each
- **Format**: JPG or WebP
- **Content**: Service-related graphics, examples, or mockups

---

## 📍 Projects Page Image Locations

**Location**: `src/app/projects/page.tsx`

**Current Behavior**: Uses ProjectCard component with Unsplash images

**Each Project Card Includes**:
```tsx
<ProjectCard
  image="..."              // Project screenshot or mockup
  title="Project Name"
  category="Category"
  description="Description"
  tags={['Tech1', 'Tech2']}
/>
```

**To Add Your Projects**:

1. **Create project entry**:
```tsx
{
  image: '/images/projects/your-project.jpg',
  title: 'Your Project Name',
  category: 'Web Development',
  description: 'Brief project description...',
  tags: ['React', 'Node.js', 'MongoDB']
}
```

2. **Upload image** to `/public/images/projects/your-project.jpg`

**Recommended Image Specifications**:
- **Dimensions**: 600x400px (3:2 aspect ratio)
- **File Size**: < 200KB each
- **Format**: JPG or WebP
- **Content**: Full-page screenshots, mockups, or app demos

---

## 📍 Contact Page Image Locations

**Location**: `src/app/contact/page.tsx`

**Current Implementation**: Background pattern in hero section (SVG, not image)

**To Add Background Image**:
```tsx
// Add after line 65 (in hero section)
<div className="absolute inset-0 z-0">
  <Image
    src="/images/contact/contact-bg.jpg"
    alt="Background"
    fill
    className="object-cover opacity-20"
  />
</div>
```

**Recommended Image Specifications**:
- **Dimensions**: 1920x1080px
- **File Size**: < 300KB
- **Format**: JPG or WebP
- **Content**: Office, workspace, or technology-related
- **Opacity**: 20% (light), 10% (dark mode)

---

## 📍 Header & Footer

**Location**: `src/components/layout/Header.tsx`

**Current Logo**: Text-based "Innovara"

**To Add Logo Image**:
```tsx
// In Header.tsx - around line 20
<Link href="/" className="flex items-center">
  <Image
    src="/images/logo.png"
    alt="Innovara Logo"
    width={50}
    height={50}
  />
</Link>
```

**Upload logo** to: `/public/images/logo.png`

**Recommended Specifications**:
- **Dimensions**: 200x200px (square)
- **Format**: PNG (transparent background)
- **File Size**: < 50KB
- **Content**: Company logo

---

## 🎯 Complete Upload Checklist

### Essential Images
- [ ] 3 project images (600x400px) → `/public/images/projects/`
- [ ] 4 team member photos (400x500px) → `/public/images/team/`
- [ ] 3 testimonial photos (100x100px) → `/public/images/testimonials/`

### Recommended Images
- [ ] 6 service images (400x300px) → `/public/images/services/`
- [ ] 1 hero banner (1920x1080px) → `/public/images/hero/`
- [ ] 1 company logo (200x200px) → `/public/images/`
- [ ] 1 contact background (1920x1080px) → `/public/images/contact/`

### Optional Images
- [ ] Additional project screenshots
- [ ] Service icons/illustrations
- [ ] About page background images
- [ ] Icons and graphics

---

## 📋 Step-by-Step: Replace External Images with Local

### For Project Images:

**Step 1**: Download image or take screenshot
```
Source: Your project files, GitHub, or website
```

**Step 2**: Optimize image
```
Tool: TinyPNG (tinypng.com)
Reduce to 600x400px
Target: < 200KB
```

**Step 3**: Upload to project
```
Location: /public/images/projects/
Name: project-name.jpg
```

**Step 4**: Update code
```tsx
// Old (external):
image: 'https://images.unsplash.com/photo-...'

// New (local):
image: '/images/projects/project-name.jpg'
```

**Step 5**: Test
```
npm run dev
http://localhost:3000/projects
Verify image displays correctly
```

---

## 🖼️ Image Quality Standards

### Resolution Guidelines
- **Hero images**: 1920x1080px minimum
- **Large cards**: 600x400px
- **Medium cards**: 400x300px
- **Small thumbnails**: 100x100px
- **Logo**: 200x200px

### File Size Guidelines
- **Hero images**: < 400KB
- **Large cards**: < 200KB each
- **Medium cards**: < 150KB each
- **Small thumbnails**: < 50KB each
- **Logo**: < 50KB

### Format Recommendations
1. **JPG** - For photos and complex images
2. **PNG** - For logos and graphics with transparency
3. **WebP** - Modern format (75% smaller than JPG)
4. **SVG** - For icons and vector graphics

### Compression Tools
- [TinyPNG](https://tinypng.com) - JPG/PNG compression
- [Squoosh](https://squoosh.app) - Google's optimizer
- [ImageOptim](https://imageoptim.com) - Batch processing

---

## 🌐 Free Stock Photo Resources

### Best for Projects/Services
- [Unsplash](https://unsplash.com) - High-quality tech photos
- [Pexels](https://pexels.com) - Curated selection
- [Pixabay](https://pixabay.com) - Free vectors and photos

### Search Terms to Use
- **Web Development**: "web design", "coding", "developer"
- **Mobile Apps**: "mobile phone", "app development", "smartphone"
- **UI/UX Design**: "design thinking", "wireframe", "prototype"
- **Digital Marketing**: "marketing", "social media", "analytics"
- **Team Photos**: "office", "team", "business people"
- **Office Background**: "workspace", "office", "modern office"

### How to Get URLs
1. Open Unsplash.com
2. Search for image
3. Right-click on image → "Copy image address"
4. Use in code:
```tsx
image: 'https://images.unsplash.com/photo-...'
```

---

## ✅ Quality Assurance Checklist

After uploading images:

- [ ] All images display without errors
- [ ] No broken image links (404 errors)
- [ ] Images load quickly
- [ ] Images look good on mobile (test at 375px)
- [ ] Images look good on tablet (test at 768px)
- [ ] Images look good on desktop (test at 1920px)
- [ ] Dark mode images are visible
- [ ] No layout shifts when images load
- [ ] File sizes are optimized
- [ ] Lighthouse score is 90+
- [ ] Images have alt text
- [ ] No duplicate images
- [ ] Consistent image quality
- [ ] Professional appearance

---

## 🔧 Troubleshooting

### Images Not Showing?

**Error 1**: 404 Not Found
```
✗ Wrong file path
✓ Check /public/images/ folder exists
✓ Check filename spelling (case-sensitive!)
✓ Verify file extension (.jpg, .png, etc.)
```

**Error 2**: Image Broken
```
✗ External URL no longer available
✓ Download image and upload locally
✓ Use new local path
```

**Error 3**: Wrong Image Displays
```
✗ Wrong file name or path
✓ Verify you're editing correct file
✓ Check image URL matches file name
✓ Hard refresh browser (Ctrl+Shift+R)
```

### Images Look Blurry?

```
✗ Image resolution too low
✓ Use high-resolution source (600x400 minimum)
✗ Image over-compressed
✓ Re-download and optimize
✓ Use better compression tool
```

### Performance Issues?

```
✗ Images too large
✓ Compress with TinyPNG
✓ Use WebP format instead
✗ Too many images loading at once
✓ Implement lazy loading
✓ Optimize image sizes
```

---

## 📞 Quick Reference

### File Path Format
```
/public/images/[section]/[name].[extension]

Examples:
/images/projects/ecommerce-platform.jpg
/images/team/alex-johnson.jpg
/images/services/web-development.jpg
```

### Code Format for Images
```tsx
// External image
image: 'https://images.unsplash.com/photo-XXXX'

// Local image
image: '/images/projects/my-project.jpg'

// Next.js Image component
<Image
  src="/images/project.jpg"
  alt="Description"
  width={600}
  height={400}
/>
```

### Recommended Dimensions
```
Hero: 1920x1080
Projects: 600x400
Services: 400x300
Team: 400x500
Testimonials: 100x100
Logo: 200x200
```

---

## 🎓 Learning Resources

- [Unsplash API](https://unsplash.com/developers) - Programmatic access
- [Cloudinary](https://cloudinary.com) - Image hosting and optimization
- [Next.js Image Docs](https://nextjs.org/docs/api-reference/next/image)
- [Web Vitals](https://web.dev/vitals/) - Performance metrics

---

**That's it!** You now have a complete map of all image locations and how to replace them. Start uploading your images and watch your website come to life! 🚀
