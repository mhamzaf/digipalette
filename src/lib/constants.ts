// Color constants
export const COLORS = {
  primary: {
    900: '#0C2B4E',
    800: '#1A3D64',
    700: '#1D546C',
  },
  neutral: {
    50: '#F4F4F4',
    100: '#F9F9F9',
    900: '#1A1A1A',
  },
  rgb: {
    primary900: 'rgb(12, 43, 78)',
    primary800: 'rgb(26, 61, 100)',
    primary700: 'rgb(29, 84, 108)',
    neutral50: 'rgb(244, 244, 244)',
  }
}

// Services data
export const SERVICES = [
  {
    id: 1,
    title: 'Website Development',
    slug: 'website-development',
    description: 'Custom, scalable websites built with modern technologies',
    shortDesc: 'Responsive, fast, and modern web solutions',
    icon: 'Globe',
    features: [
      'Responsive Design',
      'SEO Optimization',
      'Performance Tuned',
      'Mobile First',
      'API Integration',
      'Content Management',
    ],
    pricing: 'Custom',
    timeframe: '4-8 weeks',
  },
  {
    id: 2,
    title: 'Logo Design',
    slug: 'logo-design',
    description: 'Memorable brand identity through creative logo design',
    shortDesc: 'Professional branding and identity design',
    icon: 'Palette',
    features: [
      'Concept Design',
      'Multiple Revisions',
      'Vector Format',
      'Brand Guidelines',
      'Scalable Design',
      'Print Ready',
    ],
    pricing: '$500-2000',
    timeframe: '1-2 weeks',
  },
  {
    id: 3,
    title: 'E-Commerce Solutions',
    slug: 'ecommerce-solutions',
    description: 'Complete online store solutions with payment integration',
    shortDesc: 'Secure, scalable online stores',
    icon: 'ShoppingCart',
    features: [
      'Product Management',
      'Payment Gateway',
      'Inventory System',
      'Order Tracking',
      'Customer Portal',
      'Analytics Dashboard',
    ],
    pricing: 'Custom',
    timeframe: '6-12 weeks',
  },
  {
    id: 4,
    title: 'Animation Design',
    slug: 'animation-design',
    description: 'Engaging animations that enhance user experience',
    shortDesc: '2D and 3D animation services',
    icon: 'Zap',
    features: [
      'Motion Design',
      'UI Animations',
      '3D Modeling',
      'Video Production',
      'Interactive Elements',
      'Performance Optimized',
    ],
    pricing: '$1000-5000',
    timeframe: '2-4 weeks',
  },
  {
    id: 5,
    title: 'Illustration',
    slug: 'illustration',
    description: 'Custom illustrations for your brand and projects',
    shortDesc: 'Custom artwork and visual content',
    icon: 'Pencil',
    features: [
      'Character Design',
      'Icon Sets',
      'Scene Illustration',
      'Editorial Art',
      'Style Guide',
      'Unlimited Revisions',
    ],
    pricing: '$500-3000',
    timeframe: '1-3 weeks',
  },
  {
    id: 6,
    title: 'Marketing Collateral',
    slug: 'marketing-collateral',
    description: 'Professional marketing materials and brand assets',
    shortDesc: 'Brochures, banners, and promotional materials',
    icon: 'FileText',
    features: [
      'Brochure Design',
      'Business Cards',
      'Email Templates',
      'Social Media',
      'Print Materials',
      'Digital Assets',
    ],
    pricing: '$800-3000',
    timeframe: '2-3 weeks',
  },
  {
    id: 7,
    title: 'Mobile Apps',
    slug: 'mobile-apps',
    description: 'Native and cross-platform mobile applications',
    shortDesc: 'iOS and Android app development',
    icon: 'Smartphone',
    features: [
      'iOS Development',
      'Android Development',
      'Cross-platform',
      'App Store Deployment',
      'Push Notifications',
      'Offline Sync',
    ],
    pricing: 'Custom',
    timeframe: '8-16 weeks',
  },
  {
    id: 8,
    title: 'SEO Services',
    slug: 'seo-services',
    description: 'Improve your online visibility with professional SEO',
    shortDesc: 'Search engine optimization and ranking',
    icon: 'Search',
    features: [
      'Keyword Research',
      'Technical SEO',
      'Content Optimization',
      'Link Building',
      'Analytics Tracking',
      'Monthly Reports',
    ],
    pricing: '$500-3000/month',
    timeframe: 'Ongoing',
  },
  {
    id: 9,
    title: 'Digital Marketing',
    slug: 'digital-marketing',
    description: 'Complete digital marketing strategies and execution',
    shortDesc: 'Social media, PPC, and content marketing',
    icon: 'TrendingUp',
    features: [
      'Social Media Marketing',
      'PPC Campaigns',
      'Content Marketing',
      'Email Campaigns',
      'Performance Analytics',
      'Strategy Consulting',
    ],
    pricing: '$1000-5000/month',
    timeframe: 'Ongoing',
  },
  {
    id: 10,
    title: 'Creative Copywriting',
    slug: 'creative-copywriting',
    description: 'Compelling content that converts and engages',
    shortDesc: 'Website copy, blogs, and marketing content',
    icon: 'Type',
    features: [
      'Website Copy',
      'Blog Writing',
      'Ad Copy',
      'Email Content',
      'Social Media Copy',
      'SEO Copywriting',
    ],
    pricing: '$200-1000/article',
    timeframe: '3-5 days',
  },
]

// Team members
export const TEAM_MEMBERS = [
  {
    id: 1,
    name: 'Alex Johnson',
    role: 'Founder & Lead Developer',
    bio: 'Full-stack developer with 10+ years experience',
    image: '👨‍💼',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Creative Director',
    bio: 'Award-winning designer specializing in branding',
    image: '👩‍🎨',
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'Project Manager',
    bio: 'Ensuring every project exceeds expectations',
    image: '👨‍💼',
  },
  {
    id: 4,
    name: 'Emily Watson',
    role: 'UX/UI Designer',
    bio: 'Creating beautiful and intuitive user experiences',
    image: '👩‍💻',
  },
]

// Projects/Portfolio
export const PROJECTS = [
  {
    id: 1,
    title: 'TechStart - SaaS Platform',
    category: 'Website Development',
    description: 'Complete SaaS platform with real-time analytics dashboard',
    image: '🚀',
    technologies: ['React', 'Next.js', 'TypeScript', 'PostgreSQL'],
    year: 2024,
    link: '#',
  },
  {
    id: 2,
    title: 'BrandHub - Design System',
    category: 'Logo Design',
    description: 'Comprehensive brand identity and design system',
    image: '🎨',
    technologies: ['Figma', 'Design System', 'Branding'],
    year: 2024,
    link: '#',
  },
  {
    id: 3,
    title: 'ShopPro - E-Commerce Platform',
    category: 'E-Commerce Solutions',
    description: 'Full-featured e-commerce with payment processing',
    image: '🛒',
    technologies: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind'],
    year: 2024,
    link: '#',
  },
  {
    id: 4,
    title: 'AnimateStudio - Animation Platform',
    category: 'Animation Design',
    description: 'Platform for creating and sharing animations',
    image: '✨',
    technologies: ['Framer Motion', 'Canvas', 'WebGL'],
    year: 2023,
    link: '#',
  },
  {
    id: 5,
    title: 'DataViz - Analytics Dashboard',
    category: 'Website Development',
    description: 'Real-time data visualization dashboard',
    image: '📊',
    technologies: ['React', 'D3.js', 'Node.js'],
    year: 2023,
    link: '#',
  },
  {
    id: 6,
    title: 'AppFlow - Mobile App',
    category: 'Mobile Apps',
    description: 'Cross-platform productivity mobile application',
    image: '📱',
    technologies: ['React Native', 'Firebase'],
    year: 2023,
    link: '#',
  },
]

// Testimonials
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'John Smith',
    company: 'Tech Innovations Inc',
    role: 'CEO',
    text: 'DigiPalette delivered exactly what we needed. Professional, timely, and exceeded our expectations.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Maria Garcia',
    company: 'Global Solutions Ltd',
    role: 'Marketing Director',
    text: 'Outstanding team. They understood our vision and brought it to life beautifully.',
    rating: 5,
  },
  {
    id: 3,
    name: 'David Kim',
    company: 'StartUp Co',
    role: 'Founder',
    text: 'From initial consultation to final delivery, everything was smooth and professional.',
    rating: 5,
  },
]

// FAQs
export const FAQS = {
  'website-development': [
    {
      question: 'How long does a typical website project take?',
      answer: 'Most website projects take 4-8 weeks depending on complexity and scope. We provide a detailed timeline during the discovery phase.',
    },
    {
      question: 'Do you provide hosting and maintenance?',
      answer: 'Yes, we offer hosting packages and ongoing maintenance services. We can also deploy to your preferred hosting provider.',
    },
    {
      question: 'Will my website be mobile responsive?',
      answer: 'Absolutely. All our websites are built mobile-first and fully responsive across all devices.',
    },
    {
      question: 'Is SEO included?',
      answer: 'Yes, all websites include basic SEO optimization. We also offer dedicated SEO services for additional reach.',
    },
  ],
  'logo-design': [
    {
      question: 'How many concepts will I receive?',
      answer: 'We typically start with 3 initial concepts. Each package includes unlimited revisions until you\'re satisfied.',
    },
    {
      question: 'What formats will I receive?',
      answer: 'You\'ll receive your logo in vector (AI, EPS, SVG), raster (PNG, JPG), and print-ready formats.',
    },
    {
      question: 'Do you include brand guidelines?',
      answer: 'Yes, we provide comprehensive brand guidelines including color palettes, typography, and usage rules.',
    },
    {
      question: 'Can I use my logo for commercial purposes?',
      answer: 'Yes, you receive full ownership and commercial rights to all design work.',
    },
  ],
  'ecommerce-solutions': [
    {
      question: 'Which payment methods do you support?',
      answer: 'We integrate with Stripe, PayPal, Square, and other major payment gateways.',
    },
    {
      question: 'How many products can I list?',
      answer: 'Our platform supports unlimited products. You can manage inventory, variants, and pricing easily.',
    },
    {
      question: 'Do you provide analytics?',
      answer: 'Yes, comprehensive analytics dashboard with sales, traffic, and customer insights.',
    },
    {
      question: 'Can I migrate from my current platform?',
      answer: 'Absolutely. We handle complete data migration from any e-commerce platform.',
    },
  ],
}

// Stats
export const STATS = [
  { number: 150, label: 'Projects Completed', suffix: '+' },
  { number: 50, label: 'Happy Clients', suffix: '+' },
  { number: 8, label: 'Years Experience', suffix: '+' },
  { number: 200, label: 'Team Members', suffix: '+' },
]

// Export validateForm from utils
export { validateForm } from './utils'
