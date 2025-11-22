# Innovara - Professional Software Agency Website

A modern, fully-featured software agency website built with Next.js 15.3.1, React, Framer Motion, and Tailwind CSS.

## Features

✨ **Modern Design**
- Professional glassmorphism UI
- Gradient overlays and smooth shadows
- Fully responsive design (Mobile, Tablet, Desktop)
- Dark/Light mode toggle with localStorage persistence

🎬 **Animations & Interactions**
- Framer Motion page transitions
- Scroll reveal animations
- Service card hover effects
- Animated counters
- Smooth parallax effects
- Staggered animations on component mount

🎨 **Pages & Sections**
- **Home** - Hero section, services preview, testimonials, stats
- **Services** - Service listing with detailed service pages
- **Projects** - Portfolio grid with category filtering
- **About** - Company mission, vision, values, team, timeline
- **Contact** - Working contact form with validation

📱 **Technology Stack**
- Next.js 15.3.1 with App Router
- React 19
- Framer Motion for animations
- Lucide React for icons
- Tailwind CSS for styling
- TypeScript for type safety

🚀 **Performance**
- Optimized images with Next.js Image component
- Priority hints for critical resources
- CSS-in-JS optimization
- Efficient bundle splitting

🔒 **Features**
- SEO optimized meta tags
- Contact form with validation and API route
- Dark mode support with system preference detection
- Fully accessible components
- Mobile-first responsive design

## Project Structure

```
innovara-agency/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts          # Contact form API endpoint
│   │   ├── layout.tsx                # Root layout with theme provider
│   │   ├── page.tsx                  # Home page
│   │   ├── services/
│   │   │   ├── page.tsx              # Services listing
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Dynamic service detail page
│   │   ├── projects/
│   │   │   └── page.tsx              # Projects portfolio
│   │   ├── about/
│   │   │   └── page.tsx              # About company
│   │   └── contact/
│   │       └── page.tsx              # Contact form page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Navigation header
│   │   │   └── Footer.tsx            # Footer component
│   │   ├── cards/
│   │   │   ├── ServiceCard.tsx       # Service card component
│   │   │   ├── ProjectCard.tsx       # Project card component
│   │   │   └── TestimonialCard.tsx   # Testimonial card
│   │   ├── animations/
│   │   │   └── AnimatedElements.tsx  # Reusable animation components
│   │   ├── accordion/
│   │   │   └── Accordion.tsx         # FAQ accordion
│   │   └── StatCounter.tsx           # Animated counter
│   ├── providers/
│   │   └── ThemeProvider.tsx         # Dark/Light mode provider
│   ├── lib/
│   │   ├── constants.ts              # Data and constants
│   │   └── utils.ts                  # Utility functions
│   └── globals.css                   # Global styles
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
├── netlify.toml                      # Netlify deployment config
└── README.md
```

## Installation

### Prerequisites
- Node.js 18+ and npm/yarn

### Setup

1. **Clone the repository:**
```bash
git clone <repository-url>
cd innovara-agency
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Run development server:**
```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:3000` to see your website.

## Development

### Local Development
```bash
npm run dev
```
The app will automatically reload when you make changes.

### Build for Production
```bash
npm run build
npm run start
```

### Lint Code
```bash
npm run lint
```

## Customization

### Colors
Edit `src/lib/constants.ts` and `tailwind.config.ts` to customize the color palette:

```typescript
// tailwind.config.ts
colors: {
  primary: {
    900: '#0C2B4E',
    800: '#1A3D64',
    700: '#1D546C',
  },
}
```

### Content
Update `src/lib/constants.ts` to add/edit:
- Services
- Projects
- Team members
- Testimonials
- FAQs

### Styling
Modify `src/globals.css` for global styles or individual component styles.

## Deployment

### Deploy to Netlify

1. **Connect your GitHub repository:**
   - Sign in to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub account
   - Select your repository

2. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `out`

3. **Deploy:**
   - Netlify will automatically deploy on every push to your main branch

### Manual Netlify Deployment

1. **Build for static export:**
```bash
npm run build
```

2. **Deploy to Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

### Environment Variables
Create a `.env.local` file for any environment-specific variables:
```
NEXT_PUBLIC_API_URL=your_api_url
```

## Contact Form Setup

The contact form currently logs submissions to the console. To enable email sending:

1. **Option A: Use SendGrid**
```bash
npm install @sendgrid/mail
```
Update `src/app/api/contact/route.ts` to use SendGrid.

2. **Option B: Use Mailgun**
```bash
npm install mailgun.js
```

3. **Option C: Use your backend**
Forward submissions to your own email service.

## Performance Optimization

The website includes several performance optimizations:
- CSS-in-JS for smaller bundles
- Priority hints for critical resources
- Optimized animations with GPU acceleration
- Lazy loading of components
- Image optimization with Next.js Image component

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Accessibility

The website follows WCAG 2.1 guidelines:
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus indicators

## SEO

SEO features included:
- Meta tags and Open Graph
- Sitemap support (can be added)
- Structured data (can be added)
- Mobile-friendly
- Fast loading times

## Troubleshooting

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Module Resolution Issues
Ensure `tsconfig.json` paths are correct and `src/` directory exists.

### Dark Mode Not Working
Check if ThemeProvider is properly wrapped around your app in `layout.tsx`.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this template for your projects.

## Support

For issues or questions:
- 📧 Email: hello@innovara.com
- 🐛 GitHub Issues: [Create an issue]
- 💬 Discord: [Join our community]

## Credits

- Next.js - React framework
- Framer Motion - Animation library
- Lucide React - Icon library
- Tailwind CSS - Styling framework

## Changelog

### v1.0.0
- Initial release
- All pages completed
- Dark/Light mode
- Contact form integration
- Animations and interactions
- Responsive design
- Netlify deployment ready

---

**Made with ❤️ by Innovara Team**
