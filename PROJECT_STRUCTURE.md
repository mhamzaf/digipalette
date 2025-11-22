# Project Structure - Innovara Agency Website

Complete folder structure and file descriptions for the Innovara agency website.

```
innovara-agency/
├── src/
│   ├── app/                              # Next.js 15 App Router
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts              # Contact form API endpoint
│   │   │
│   │   ├── services/
│   │   │   ├── page.tsx                  # Services listing page
│   │   │   └── [slug]/
│   │   │       └── page.tsx              # Dynamic service detail page
│   │   │
│   │   ├── projects/
│   │   │   └── page.tsx                  # Portfolio/projects page
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx                  # Company about page
│   │   │
│   │   ├── contact/
│   │   │   └── page.tsx                  # Contact form page
│   │   │
│   │   ├── layout.tsx                    # Root layout with theme provider
│   │   └── page.tsx                      # Home page (landing)
│   │
│   ├── components/                       # Reusable React components
│   │   ├── layout/
│   │   │   ├── Header.tsx                # Navigation header with theme toggle
│   │   │   └── Footer.tsx                # Footer with links and contact info
│   │   │
│   │   ├── cards/
│   │   │   ├── ServiceCard.tsx           # Service showcase card
│   │   │   ├── ProjectCard.tsx           # Portfolio project card
│   │   │   └── TestimonialCard.tsx       # Client testimonial card
│   │   │
│   │   ├── animations/
│   │   │   └── AnimatedElements.tsx      # Framer Motion animation components
│   │   │       - ScrollReveal
│   │   │       - FadeIn
│   │   │       - SlideInUp
│   │   │       - SlideInLeft
│   │   │       - SlideInRight
│   │   │       - StaggerContainer
│   │   │       - StaggerItem
│   │   │
│   │   ├── accordion/
│   │   │   └── Accordion.tsx             # FAQ accordion component
│   │   │
│   │   └── StatCounter.tsx               # Animated number counter
│   │
│   ├── providers/
│   │   └── ThemeProvider.tsx             # Dark/Light mode context provider
│   │
│   ├── lib/
│   │   ├── constants.ts                  # All data and constants
│   │   │   - COLORS (color palette)
│   │   │   - SERVICES (10 services with details)
│   │   │   - TEAM_MEMBERS (team info)
│   │   │   - PROJECTS (portfolio)
│   │   │   - TESTIMONIALS (client quotes)
│   │   │   - FAQS (service FAQs)
│   │   │   - STATS (company metrics)
│   │   │
│   │   └── utils.ts                      # Utility functions
│   │       - cn() (className merger)
│   │       - formatDate()
│   │       - scrollToSection()
│   │       - validateEmail()
│   │       - validateForm()
│   │
│   └── globals.css                       # Global Tailwind styles
│       - Base styles
│       - Glassmorphism effects
│       - Custom scrollbar
│       - Utility classes
│
├── public/                               # Static assets (optional)
│   └── favicon.ico
│
├── Configuration Files
│   ├── package.json                      # Dependencies and scripts
│   ├── tsconfig.json                     # TypeScript configuration
│   ├── tailwind.config.ts                # Tailwind CSS configuration
│   ├── postcss.config.js                 # PostCSS configuration
│   ├── next.config.js                    # Next.js configuration
│   └── netlify.toml                      # Netlify deployment config
│
├── Documentation
│   ├── README.md                         # Project overview and setup
│   ├── DEPLOYMENT.md                     # Complete deployment guide
│   ├── QUICKSTART.md                     # 5-minute quick start
│   └── PROJECT_STRUCTURE.md              # This file
│
└── .gitignore                            # Git ignore rules


## File Descriptions

### Pages (src/app/)

#### page.tsx (Home Page)
- Hero section with animated background
- Services preview cards
- Animated statistics
- Technologies section
- Client testimonials
- Call-to-action sections

#### services/page.tsx
- Grid of all services (10 services)
- Service cards with hover effects
- "Why Choose Us" section
- Call-to-action button

#### services/[slug]/page.tsx
- Dynamic service detail page
- Service features list
- FAQ accordion
- Sidebar with pricing
- "Get Quote" button

#### projects/page.tsx
- Portfolio grid layout
- Category filter buttons
- Project cards with hover effects
- Smooth animations
- Call-to-action

#### about/page.tsx
- Mission and vision sections
- Core values grid
- Company timeline
- Team member cards
- Call-to-action

#### contact/page.tsx
- Contact form with validation
- Contact information (email, phone, address)
- Business hours
- Success/error messages
- API form submission

### Components (src/components/)

#### layout/Header.tsx
- Fixed navigation bar
- Logo and branding
- Navigation links
- Theme toggle (dark/light mode)
- Mobile menu with hamburger
- Scroll-based styling

#### layout/Footer.tsx
- Company info section
- Services links
- Company links
- Contact information
- Social media links
- Copyright info

#### cards/ServiceCard.tsx
- Service title and description
- Icon display
- Link to service detail page
- Hover animations
- Gradient backgrounds

#### cards/ProjectCard.tsx
- Project title and category
- Badge with category
- Description
- Emoji/image placeholder
- Hover effects with animation
- "View Case Study" prompt

#### cards/TestimonialCard.tsx
- Star rating display
- Client quote
- Client name and company
- Role information
- Avatar initial

#### accordion/Accordion.tsx
- FAQ items with smooth animation
- Expand/collapse functionality
- Chevron rotation animation
- Keyboard accessible

#### StatCounter.tsx
- Animated number increment
- Animated on scroll into view
- Suffix support (+, %, etc.)
- Gradient text

#### animations/AnimatedElements.tsx
Multiple reusable animation components:
- **ScrollReveal**: Reveals element on scroll
- **FadeIn**: Fade in animation
- **SlideInUp**: Slide up from bottom
- **SlideInLeft**: Slide from left
- **SlideInRight**: Slide from right
- **StaggerContainer**: Parent for staggered animations
- **StaggerItem**: Child with stagger animation

### Providers (src/providers/)

#### ThemeProvider.tsx
- Manages dark/light mode state
- Persists theme to localStorage
- Respects system preference
- Uses React Context API
- Applied at root layout

### Utilities (src/lib/)

#### constants.ts
All data structures:
- **COLORS**: Color palette definitions
- **SERVICES**: 10 service objects with features, pricing, FAQs
- **TEAM_MEMBERS**: 4 team member profiles
- **PROJECTS**: 6 portfolio projects
- **TESTIMONIALS**: 3 client testimonials
- **FAQS**: Service-specific FAQ items
- **STATS**: 4 company statistics

#### utils.ts
Utility functions:
- **cn()**: Merge CSS classes
- **formatDate()**: Format dates
- **scrollToSection()**: Smooth scroll to elements
- **validateEmail()**: Email validation
- **validateForm()**: Form validation

### Styles (src/globals.css)
- Tailwind directives (@tailwind)
- Base HTML/body styles
- Glassmorphism utility classes
- Gradient text utility
- Custom scrollbar styling
- Selection styling
- Focus/accessibility styles

### Configuration Files

#### tailwind.config.ts
- Primary color palette (3 shades)
- Neutral colors
- Custom animations (fade-in, slide-up, etc.)
- Keyframe definitions
- Glassmorphic shadows
- Backdrop blur utilities

#### next.config.js
- React strict mode
- SWC minification
- Image optimization
- Unoptimized for Netlify
- DNS prefetch headers
- Link prefetch priority

#### tsconfig.json
- ES2020 target
- Path aliases (@/*)
- Strict mode enabled
- DOM libraries
- JSX preserved for Framer Motion

#### postcss.config.js
- Tailwind CSS plugin
- Autoprefixer plugin

#### package.json
Dependencies:
- next (15.3.1)
- react (19.0.0)
- react-dom (19.0.0)
- framer-motion (11.0.0+)
- lucide-react (0.463.0+)
- tailwindcss (3.4.0+)
- autoprefixer (10.4.0+)
- postcss (8.4.0+)

#### netlify.toml
- Build command: npm run build
- Publish directory: out
- Redirect rules for SPA
- Cache headers for assets
- Performance optimization headers

### Documentation Files

#### README.md
- Complete project overview
- Feature list
- Installation instructions
- Development guide
- Customization guide
- Deployment information
- Troubleshooting tips

#### DEPLOYMENT.md
- 50+ steps for deployment
- Local setup
- Production build process
- Netlify deployment (2 methods)
- Domain configuration
- SSL/TLS setup
- Email configuration
- Performance monitoring
- Continuous deployment
- Troubleshooting

#### QUICKSTART.md
- 5-minute setup
- Key files to know
- Common tasks
- Build commands
- Deployment quick steps
- Troubleshooting quick fixes

---

## Data Structure Examples

### Service Object
```typescript
{
  id: 1,
  title: 'Website Development',
  slug: 'website-development',
  description: '...',
  shortDesc: '...',
  icon: 'Globe',
  features: ['...'],
  pricing: 'Custom',
  timeframe: '4-8 weeks',
}
```

### Project Object
```typescript
{
  id: 1,
  title: 'TechStart - SaaS Platform',
  category: 'Website Development',
  description: '...',
  image: '🚀',
  technologies: ['...'],
  year: 2024,
  link: '#',
}
```

### Team Member Object
```typescript
{
  id: 1,
  name: 'Alex Johnson',
  role: 'Founder & Lead Developer',
  bio: '...',
  image: '👨‍💼',
}
```

---

## Key Features Overview

✨ **Complete Pages**
- Home with hero and multiple sections
- Services listing with 10 services
- Dynamic service detail pages
- Projects portfolio with filtering
- About page with team and timeline
- Contact page with form

🎨 **Animations**
- Scroll reveal animations
- Page transition animations
- Service card hover effects
- Animated counters
- Smooth scroll effects
- Staggered item animations

🌓 **Theme System**
- Dark mode toggle
- Light mode toggle
- Persistent storage
- System preference detection
- Smooth transitions

📱 **Responsive Design**
- Mobile-first approach
- Tablet optimization
- Desktop optimization
- Hamburger mobile menu
- Responsive images and text

🔍 **SEO & Performance**
- Meta tags and Open Graph
- Semantic HTML
- TypeScript for type safety
- Optimized bundle
- CSS-in-JS efficiency
- Fast loading times

---

## Next Steps

1. **Customize Content**: Edit `src/lib/constants.ts`
2. **Update Colors**: Edit `tailwind.config.ts`
3. **Add Logo**: Replace "I" in Header component
4. **Build for Production**: Run `npm run build`
5. **Deploy to Netlify**: Follow DEPLOYMENT.md

---

For questions or issues, see README.md or DEPLOYMENT.md
