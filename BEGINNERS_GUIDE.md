# 🎓 Innovara Agency - Complete Beginner's Guide
## How to Manage, Customize, and Deploy Your Website

**Last Updated**: November 16, 2025  
**Difficulty Level**: Beginner-Friendly ✅  
**Time to Read**: 30-45 minutes

---

## 📚 Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure Explained](#project-structure-explained)
3. [Frontend Customization by Page](#frontend-customization-by-page)
4. [Backend & API Customization](#backend--api-customization)
5. [Styling & Design](#styling--design)
6. [Testing Locally](#testing-locally)
7. [Deployment to Hostinger](#deployment-to-hostinger)
8. [Troubleshooting](#troubleshooting)
9. [Common Tasks Quick Reference](#common-tasks-quick-reference)

---

## Getting Started

### What You Need to Know First

**Your website is built with**:
- **Next.js 15** - A framework that runs websites
- **React 19** - Used to build the visual parts
- **Tailwind CSS** - Used for styling (colors, spacing, etc.)
- **Framer Motion** - Used for animations (smooth effects)

**You don't need to understand all of this** to make changes. Think of it like a car:
- You don't need to understand the engine to drive it
- You just need to know which button controls what

### Tools You Need

1. **VS Code** (Code editor) - Download from [code.visualstudio.com](https://code.visualstudio.com)
2. **Node.js** (Required to run the website) - Download from [nodejs.org](https://nodejs.org)
3. **Git** (Optional, for version control) - Download from [git-scm.com](https://git-scm.com)

### First Time Setup

If this is your first time:

```bash
# 1. Open PowerShell
# 2. Navigate to your project folder
cd E:\practice\innovaralab

# 3. Install all dependencies (do this once)
npm install

# 4. Start the website locally
npm run dev

# 5. Open your browser and go to http://localhost:3000
```

**That's it!** Your website should appear in your browser. ✅

---

## Project Structure Explained

Let me show you where everything is:

```
innovaralab/
├── src/
│   ├── app/                          # Main pages (Home, About, Services, etc.)
│   │   ├── page.tsx                  # Home page
│   │   ├── about/
│   │   │   └── page.tsx              # About page
│   │   ├── services/
│   │   │   └── page.tsx              # Services page
│   │   ├── projects/
│   │   │   └── page.tsx              # Projects page
│   │   ├── contact/
│   │   │   ├── page.tsx              # Contact page
│   │   │   └── api/contact/route.ts  # Backend for contact form
│   │   ├── layout.tsx                # Header & Footer
│   │
│   ├── components/                   # Reusable building blocks
│   │   ├── animations/               # Animation effects
│   │   ├── cards/                    # Card components (ServiceCard, ProjectCard, etc.)
│   │   ├── layout/                   # Header & Footer components
│   │
│   ├── providers/                    # Theme settings (dark/light mode)
│
├── public/                           # Images, icons, static files
├── package.json                      # List of all tools used
├── tailwind.config.ts                # Styling configuration
├── next.config.js                    # Website configuration
│
└── README.md                         # Project documentation
```

### Simple Explanation

- **`src/app/page.tsx`** = Your Home page (what people see first)
- **`src/app/about/page.tsx`** = About page
- **`src/app/services/page.tsx`** = Services page
- **`src/components/`** = Reusable parts (Header, Footer, Cards, etc.)
- **`tailwind.config.ts`** = Colors, fonts, and styling rules

**Key Point**: To change something on the website, you edit the `.tsx` files in `src/app/` folder.

---

## Frontend Customization by Page

### A) HOME PAGE - How to Customize Everything

**File Location**: `src/app/page.tsx`

The home page has 8 main sections. Let me show you how to edit each one:

#### 1. Hero Section (Top Banner with Big Heading)

**What it looks like in the code**:

```tsx
{/* HERO SECTION - This is what people see first */}
{/* CHANGING THE MAIN HEADING */}
<h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
  Transform Your Business With Innovative Tech Solutions
</h1>

{/* CHANGING THE SUBHEADING */}
<p className="text-xl md:text-2xl text-neutral-300 mb-8">
  We build high-performance web and mobile apps that drive results
</p>

{/* CHANGING BUTTON TEXT AND LINKS */}
<Link href="/services">Get Started</Link>  {/* Change "Get Started" text or link */}
```

**How to Change Text**:

1. Open `src/app/page.tsx`
2. Find the text you want to change (it's usually in quotes like `"Transform Your Business..."`)
3. Replace it with your own text
4. Save the file (Ctrl + S)
5. Your website will automatically update! (you'll see a message in the terminal)

**Example**: Change the heading to:
```tsx
<h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
  Grow Your Business With AI-Powered Solutions
</h1>
```

**To Change Button Links**:

Find lines like:
```tsx
<Link href="/services">Get Started</Link>
```

Change the link to:
- `/services` → Services page
- `/about` → About page
- `/contact` → Contact page
- `/projects` → Projects page
- `https://www.google.com` → External website

**To Change Button Colors**:

Look for class names like `bg-primary-700` or `hover:bg-primary-600`:

```tsx
{/* This is BLUE button - change to green */}
<button className="bg-primary-700 hover:bg-primary-600 text-white px-8 py-3 rounded-lg">
  Click Me
</button>
```

**Common Color Classes**:
- `bg-primary-900` = Very dark blue
- `bg-primary-700` = Medium blue (usually used for buttons)
- `text-white` = White text
- `text-primary-900` = Dark blue text

You can find all colors in `tailwind.config.ts` file.

#### 2. Services Section (6 Service Cards)

**Where to find it**: Search for `{/* SERVICES SECTION */}` in the page.tsx file

**What to Change**:

```tsx
{/* SERVICE 1 - Change title, description, features */}
<ServiceCard
  icon={Code2}           {/* Icon type - see list below */}
  title="Web Development"  {/* Service name */}
  description="Custom web applications built with modern technologies"
/>
```

**Icon Options** (Icons from Lucide):

Replace `Code2` with any of these:
- `Code2` = Code icon
- `Smartphone` = Mobile phone icon
- `Palette` = Design/color icon
- `Globe` = Website/world icon
- `Zap` = Lightning/fast icon
- `TrendingUp` = Growth/chart icon
- `Check` = Checkmark
- `Users` = People
- `Cog` = Settings

**To Add a New Service**:

1. Find the services section
2. Copy one entire ServiceCard block
3. Paste it below
4. Change the text, icon, and description
5. Save and refresh

**Example**:
```tsx
<ServiceCard
  icon={Zap}
  title="API Development"
  description="Build powerful APIs for your applications"
/>
```

#### 3. Stats Section (Numbers like "150+ Projects")

**How to Change Numbers**:

```tsx
{/* Change number and label */}
<div>
  <CounterNumber value={150} suffix="+" /> {/* Change 150 to your number */}
  <p>Projects Delivered</p> {/* Change this text */}
</div>
```

**Change the `value={150}` to any number you want**. The animation will count up to that number!

#### 4. Featured Projects Section (Project Cards)

**How to Change Project Information**:

```tsx
<ProjectCard
  image="https://images.unsplash.com/photo-1460925895917-aeb19be489c7"
  title="E-Commerce Platform"
  category="Web Development"
  description="Modern online store with payment integration"
  tags={['React', 'Node.js', 'MongoDB']}
/>
```

**To Change**:
- `image` = URL of the project image (from Unsplash or your server)
- `title` = Project name
- `category` = Type of project
- `description` = What the project does
- `tags` = Technologies used

**Where to Get Images**:

Free images from:
- [Unsplash.com](https://unsplash.com) - Search for images, copy the URL
- [Pexels.com](https://pexels.com) - Another free image site
- Your own images - Upload to `/public/images/` folder

**Example with Your Image**:

1. Upload your image to `/public/images/my-project.jpg`
2. Use it like:
```tsx
<ProjectCard
  image="/images/my-project.jpg"
  title="My Amazing Project"
  ...
/>
```

#### 5. Testimonials Section (Customer Reviews)

**How to Change Testimonials**:

```tsx
<EnhancedTestimonialCard
  name="John Smith"              {/* Customer name */}
  role="CEO"                      {/* Their job title */}
  company="Tech Corp"             {/* Their company */}
  message="Innovara delivered exactly what we needed..."  {/* What they said */}
  image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
  rating={5}                      {/* Rating out of 5 */}
/>
```

**To Add More Testimonials**:

Copy the entire block and change:
- `name` = Person's name
- `role` = Their job title
- `company` = Where they work
- `message` = What they say about your company
- `image` = Their photo URL
- `rating` = 1 to 5 stars

#### 6. Tech Stack Section (Technologies Used)

**How to Change**:

```tsx
{/* TECH STACK SECTION */}
{/* This shows: React, Next.js, TypeScript, Tailwind, Framer Motion, Node.js */}

{/* To change, find this code and modify: */}
const technologies = [
  { name: 'React', emoji: '⚛️' },
  { name: 'Next.js', emoji: '▲' },
  { name: 'TypeScript', emoji: '🔷' },
  { name: 'Tailwind CSS', emoji: '🎨' },
  { name: 'Framer Motion', emoji: '✨' },
  { name: 'Node.js', emoji: '💚' },
]
```

**To Add a New Technology**:

```tsx
const technologies = [
  { name: 'React', emoji: '⚛️' },
  { name: 'Next.js', emoji: '▲' },
  { name: 'Python', emoji: '🐍' },  {/* NEW - Add this */}
  // ... rest
]
```

#### 7. CTA Section (Final Call to Action)

**Where it is**: Bottom of the page - "Ready to Transform Your Business?"

**How to Change**:

```tsx
<h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
  Ready to Transform Your Business?
</h2>

<p className="text-xl text-neutral-200 mb-8">
  Let's work together to create something amazing.
</p>

<Link href="/contact" className="...">
  Start Your Project Today
</Link>
```

Simply change the text inside the quotes. Easy!

---

### B) ABOUT PAGE - How to Customize

**File Location**: `src/app/about/page.tsx`

#### What's on the About Page

- Company story/mission
- Team members (if you have one)
- Company values/highlights
- Contact information

#### How to Edit

**Change Company Story**:

Find text like:
```tsx
<h1>About Innovara</h1>
<p>We are a team of passionate developers...</p>
```

Just replace the text between the quotes with your own story.

**Add Team Members**:

If there's a team section, you'll see code like:

```tsx
{/* TEAM MEMBERS */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Member 1 */}
  <div>
    <img src="image-url" alt="John Doe" />
    <h3>John Doe</h3>
    <p>CEO & Founder</p>
  </div>
  
  {/* Add more members - copy and paste the above, change details */}
</div>
```

**To Add a Team Member**:

1. Copy the member block
2. Paste it below
3. Change the name, role, and image URL
4. Save

**Change Company Values/Mission**:

Find sections titled "Our Mission" or "Our Values" and change the text.

---

### C) SERVICES PAGE - How to Customize

**File Location**: `src/app/services/page.tsx`

#### What's on the Services Page

This page lists all your services in detail.

#### How to Edit

**Change Service Title**:

```tsx
<h2 className="text-4xl font-bold">Web Development</h2>
```

Just replace "Web Development" with your service name.

**Change Service Description**:

```tsx
<p>
  We build fast, responsive, and secure web applications using modern technologies.
</p>
```

Replace with your description.

**Change Service Features**:

```tsx
<ul>
  <li>✓ Responsive Design</li>
  <li>✓ SEO Optimized</li>
  <li>✓ High Performance</li>
</ul>
```

Add or remove features by copying/removing list items.

**Add a New Service**:

1. Find one complete service section
2. Copy all of it
3. Paste below
4. Change all the text, title, icon, and description
5. Save

---

### D) PROJECTS PAGE - How to Customize

**File Location**: `src/app/projects/page.tsx`

#### How to Change Projects

This page showcases your work.

**Edit Existing Project**:

```tsx
<ProjectCard
  image="/images/project1.jpg"        {/* Project image */}
  title="E-Commerce Website"          {/* Project name */}
  category="Web Development"          {/* Type */}
  description="Built a modern online store with..."  {/* Description */}
  tags={['React', 'Node.js', 'MongoDB']}  {/* Technologies */}
/>
```

**How to Change Each Part**:

1. **Image**: Replace the URL with your project image
2. **Title**: Change the project name
3. **Category**: Change what type of project it is
4. **Description**: Describe what you did
5. **Tags**: List the technologies used

**Add New Project**:

1. Copy one ProjectCard block
2. Paste it below
3. Fill in your project details
4. Save

**Example**:

```tsx
<ProjectCard
  image="/images/my-new-project.jpg"
  title="Mobile App for Fitness"
  category="Mobile Development"
  description="iOS and Android app for tracking workouts"
  tags={['React Native', 'Firebase', 'Redux']}
/>
```

---

### E) CONTACT PAGE - How to Customize

**File Location**: `src/app/contact/page.tsx`

#### What's on the Contact Page

- Contact form (for people to send messages)
- Company contact information
- Social media links

#### How to Change Contact Information

**Change Phone Number**:

```tsx
<p>Phone: <a href="tel:+1234567890">+1 (234) 567-8900</a></p>
```

Replace `+1234567890` with your actual phone number (no spaces or dashes in the tel link).

**Change Email Address**:

```tsx
<p>Email: <a href="mailto:hello@innovara.com">hello@innovara.com</a></p>
```

Replace `hello@innovara.com` with your actual email.

**Change Address**:

```tsx
<p>Address: 123 Tech Street, Your City, Country 12345</p>
```

Replace with your actual address.

**Change Social Media Links**:

```tsx
<a href="https://twitter.com/yourprofile">Twitter</a>
<a href="https://linkedin.com/company/yourcompany">LinkedIn</a>
<a href="https://github.com/yourprofile">GitHub</a>
```

Replace the URLs with your actual social media profiles.

#### How to Change Contact Form

The form may have fields like:

```tsx
{/* Name field */}
<input type="text" placeholder="Your Name" name="name" required />

{/* Email field */}
<input type="email" placeholder="Your Email" name="email" required />

{/* Message field */}
<textarea placeholder="Your Message" name="message" required></textarea>
```

**To Add a New Form Field**:

```tsx
{/* NEW FIELD - Phone number */}
<input type="tel" placeholder="Your Phone" name="phone" />
```

**Common Field Types**:
- `type="text"` → Text input (name, company, etc.)
- `type="email"` → Email input
- `type="tel"` → Phone number
- `type="number"` → Numbers only
- `type="date"` → Date picker
- `<textarea>` → Large text area for messages

**Important**: To make the form actually send emails, you need backend setup (see Backend section below).

---

### F) HEADER & FOOTER - How to Customize

**File Location**: `src/components/layout/Header.tsx` and `Footer.tsx`

#### Change Logo

**In Header.tsx**, find:

```tsx
<Link href="/" className="text-2xl font-bold">
  Innovara
</Link>
```

Replace "Innovara" with your company name.

**To Use an Image Logo**:

```tsx
<Link href="/">
  <img src="/logo.png" alt="Logo" width={50} height={50} />
</Link>
```

(Upload your logo to `/public/logo.png` first)

#### Change Navigation Links

Find the navigation menu:

```tsx
<nav>
  <Link href="/about">About</Link>
  <Link href="/services">Services</Link>
  <Link href="/projects">Projects</Link>
  <Link href="/contact">Contact</Link>
</nav>
```

**To Add a New Link**:

```tsx
<nav>
  <Link href="/about">About</Link>
  <Link href="/services">Services</Link>
  <Link href="/blog">Blog</Link>        {/* NEW */}
  <Link href="/projects">Projects</Link>
  <Link href="/contact">Contact</Link>
</nav>
```

**To Change Link Text**:

```tsx
<Link href="/services">Our Solutions</Link>  {/* Changed from "Services" */}
```

#### Change Footer Information

Find the Footer.tsx file:

```tsx
<footer>
  <p>&copy; 2025 Innovara Agency. All rights reserved.</p>
  
  {/* Change company name */}
  {/* Change copyright year */}
  
  {/* Social links */}
  <a href="https://twitter.com">Twitter</a>
  <a href="https://linkedin.com">LinkedIn</a>
  
  {/* Contact footer info */}
  <p>Email: hello@innovara.com</p>
</footer>
```

**Change Each Part**:

1. **Company name**: "Innovara" → Your company name
2. **Year**: "2025" → Current year
3. **Social links**: Replace URLs with your profiles
4. **Email**: Replace with your email

**Example**:

```tsx
<footer>
  <p>&copy; 2025 Your Company Name. All rights reserved.</p>
  
  <a href="https://twitter.com/yourprofile">Twitter</a>
  <a href="https://linkedin.com/company/yourcompany">LinkedIn</a>
  
  <p>Email: contact@yourcompany.com</p>
  <p>Phone: +1 (555) 123-4567</p>
</footer>
```

---

## Styling & Design

### How to Change Colors

**Where Colors Are Defined**: `tailwind.config.ts`

**Current Colors**:

```ts
colors: {
  primary: {
    900: '#0C2B4E',    // Very dark blue
    800: '#1A3D64',    // Dark blue
    700: '#1D546C',    // Medium blue
  },
  neutral: {
    50: '#F4F4F4',     // Light gray/white
  }
}
```

**How to Change Colors**:

1. Open `tailwind.config.ts`
2. Find the colors section
3. Replace the hex codes with your colors
4. Save and your website updates!

**Finding Color Codes**:

Use [Coolors.co](https://coolors.co) or [Color-hex.com](https://www.color-hex.com)

**Example - Change Primary Blue to Purple**:

```ts
colors: {
  primary: {
    900: '#2D1B69',    // Dark purple
    800: '#5A3FA1',    // Medium purple
    700: '#7C5AC2',    // Light purple
  },
}
```

### How to Change Fonts

**In Tailwind Config**:

```ts
fontFamily: {
  sans: ['Inter', 'sans-serif'],  // Main font
}
```

**To Change Font**:

1. Replace 'Inter' with a different font name
2. Popular fonts: 'Poppins', 'Playfair Display', 'Montserrat', 'Roboto'

### How to Change Spacing

**Example in Code**:

```tsx
<div className="px-4 py-8">
  {/* px-4 = padding left & right */}
  {/* py-8 = padding top & bottom */}
</div>
```

**Common Spacing Units**:
- `px-2` = Small horizontal padding
- `px-4` = Medium horizontal padding
- `px-8` = Large horizontal padding
- `py-2` = Small vertical padding
- `py-8` = Large vertical padding

### Dark Mode Support

**The website already supports dark/light mode!**

Users can toggle in the header (moon/sun icon).

**To Ensure Dark Mode Works**:

When changing colors, also add `dark:` versions:

```tsx
<div className="bg-white dark:bg-primary-900 text-black dark:text-white">
  Your content
</div>
```

This means:
- Light mode: white background, black text
- Dark mode: dark blue background, white text

---

## Backend & API Customization

### Understanding the Contact Form Backend

**File Location**: `src/app/api/contact/route.ts`

This file handles form submissions. When someone fills out the contact form, this code processes it.

### How to Change Email Address for Submissions

**Current Code**:

```ts
const adminEmail = 'admin@innovara.com'  // Where form submissions go
const replyEmail = 'noreply@innovara.com'  // Sender email
```

**To Change**:

```ts
const adminEmail = 'your-email@yourcompany.com'  // Your actual email
const replyEmail = 'noreply@yourcompany.com'     // Can be anything
```

**Replace with your actual email addresses**.

### How to Configure Email Service (SendGrid or Nodemailer)

The form needs an email service to actually send emails. Here are the options:

#### Option 1: Using SendGrid (Recommended for Beginners)

**Step 1**: Create a SendGrid account at [sendgrid.com](https://sendgrid.com)

**Step 2**: Get your API key from SendGrid

**Step 3**: Add to `.env.local` file:

```
SENDGRID_API_KEY=your_api_key_here
```

**Step 4**: Update the contact backend code to use SendGrid

```ts
import sgMail from '@sendgrid/mail'

sgMail.setApiKey(process.env.SENDGRID_API_KEY)

export async function POST(request: Request) {
  const { name, email, message } = await request.json()
  
  try {
    await sgMail.send({
      to: 'admin@yourcompany.com',
      from: 'noreply@yourcompany.com',
      subject: `New Contact: ${name}`,
      text: message,
    })
    
    return new Response(JSON.stringify({ success: true }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false }), { status: 500 })
  }
}
```

#### Option 2: Using Gmail (Simpler)

**Step 1**: Generate an "App Password" from your Gmail account

**Step 2**: Add to `.env.local`:

```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**Step 3**: Use Nodemailer in the backend code

```ts
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export async function POST(request: Request) {
  const { name, email, message } = await request.json()
  
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'admin@yourcompany.com',
      subject: `New Contact: ${name}`,
      text: `From: ${email}\n\n${message}`,
    })
    
    return new Response(JSON.stringify({ success: true }), { status: 200 })
  } catch (error) {
    return new Response(JSON.stringify({ success: false }), { status: 500 })
  }
}
```

### Add New Form Fields to Backend

**If you added a new field in the form like phone number**:

```ts
export async function POST(request: Request) {
  const { name, email, message, phone } = await request.json()  // Add phone
  
  // Send email with the new field
  const emailBody = `
    Name: ${name}
    Email: ${email}
    Phone: ${phone}
    Message: ${message}
  `
  
  // ... send email with emailBody
}
```

### Create a Simple Newsletter Endpoint

**Want to let people subscribe to a newsletter?**

Create a new file: `src/app/api/newsletter/route.ts`

```ts
export async function POST(request: Request) {
  const { email } = await request.json()
  
  // Validate email
  if (!email || !email.includes('@')) {
    return new Response(JSON.stringify({ error: 'Invalid email' }), { status: 400 })
  }
  
  // TODO: Save to database or send to email service
  
  return new Response(JSON.stringify({ success: true, message: 'Subscribed!' }), { status: 200 })
}
```

### Connect to a Database

**For storing data (contacts, subscribers, etc.), you can use**:

#### Option 1: Firebase (Easiest - No Backend Needed)

1. Create account at [firebase.google.com](https://firebase.google.com)
2. Create a Realtime Database or Firestore
3. Get your credentials
4. Add to `.env.local`
5. Use Firebase SDK in your code

#### Option 2: MongoDB (Most Popular)

1. Create account at [mongodb.com](https://mongodb.com)
2. Create a cluster
3. Get connection string
4. Add to `.env.local`: `MONGODB_URI=...`
5. Use MongoDB driver in your backend

#### Option 3: Supabase (PostgreSQL - Recommended)

1. Create account at [supabase.com](https://supabase.com)
2. Create a project
3. Get connection details
4. Very beginner-friendly with great documentation

### Test Your Backend Locally

**Using Postman (Free Tool)**:

1. Download [Postman.com](https://www.postman.com/downloads/)
2. Create a new POST request
3. Enter: `http://localhost:3000/api/contact`
4. Add JSON body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello!"
}
```
5. Click Send
6. Check if you get a success response

**Or Using Browser Console**:

```js
fetch('http://localhost:3000/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Hello!'
  })
})
.then(r => r.json())
.then(data => console.log(data))
```

---

## Testing Locally

### How to Run Your Website Locally

**Every time you want to test**:

```bash
# 1. Open PowerShell in your project folder
cd E:\practice\innovaralab

# 2. Start the development server
npm run dev

# 3. Open browser to http://localhost:3000
```

Your changes appear automatically! (You might need to refresh the browser)

### What to Test

#### 1. Test All Pages Load

- [ ] Home page - `/`
- [ ] About page - `/about`
- [ ] Services page - `/services`
- [ ] Projects page - `/projects`
- [ ] Contact page - `/contact`

All should load without errors.

#### 2. Test Navigation

- [ ] Click header links - Go to correct pages
- [ ] Click buttons with links - Go to correct pages
- [ ] Footer links work - Go to correct pages

#### 3. Test Responsiveness

**On Desktop**:
1. Open DevTools (F12)
2. Click device toggle (icon showing phone/tablet)
3. Test at these sizes:
   - **Mobile**: 375px width
   - **Tablet**: 768px width
   - **Desktop**: 1920px width

**Check**:
- [ ] Text is readable
- [ ] Images fit properly
- [ ] Buttons are clickable
- [ ] No horizontal scroll

#### 4. Test Forms

- [ ] Fill out contact form
- [ ] Submit it
- [ ] Check if you get a success message
- [ ] Check your email for submission

#### 5. Test Dark Mode

- [ ] Click theme toggle (moon icon)
- [ ] Website should go dark
- [ ] Text should be readable
- [ ] Click again - goes back to light

#### 6. Check Browser Console for Errors

1. Press F12 (Open DevTools)
2. Click "Console" tab
3. Look for red error messages
4. Fix any errors shown

### Common Issues When Testing

**Issue**: Page shows old content

**Solution**: 
- Hard refresh: Ctrl + Shift + R
- Clear cache: DevTools → Application → Clear Storage

**Issue**: Styling looks broken

**Solution**:
- Wait a few seconds (Tailwind rebuilds)
- Hard refresh: Ctrl + Shift + R

**Issue**: Images not showing

**Solution**:
- Check image URL is correct
- Make sure image file exists
- Use full URLs (https://...) for external images

---

## Deployment to Hostinger

### Step 1: Prepare Your Project for Deployment

**Create a Production Build**:

```bash
npm run build
```

This creates an optimized version of your website for the internet.

**Check for Errors**:

If build fails, fix any errors shown. Common issues:
- Missing files
- Syntax errors in code
- Broken imports

### Step 2: Get Hostinger Hosting

1. Go to [hostinger.com](https://hostinger.com)
2. Buy a hosting plan (Node.js hosting recommended)
3. Get your hosting credentials:
   - FTP username
   - FTP password
   - FTP host/server
   - SSH access (optional but helpful)

### Step 3: Upload Files to Hostinger

**Option A: Using File Manager (Easier)**

1. Log in to Hostinger
2. Go to File Manager
3. Navigate to `public_html` or `www` folder
4. Upload your project files:
   - `src/` folder
   - `public/` folder
   - `package.json`
   - `next.config.js`
   - `tsconfig.json`
   - `tailwind.config.ts`
   - All other `.ts`, `.tsx`, `.js` files

**Option B: Using FTP (More Technical)**

1. Download FileZilla or WinSCP
2. Connect using Hostinger FTP credentials
3. Drag & drop files to server

**Option C: Using Git (Most Professional)**

```bash
# 1. Initialize git (if not already)
git init

# 2. Add remote (get from Hostinger)
git remote add production https://git.hostinger.com/repo.git

# 3. Push to server
git push production main
```

### Step 4: Install Dependencies on Hostinger

**Via SSH (Terminal)**:

```bash
# 1. Connect to server
ssh user@hostingserver.com

# 2. Navigate to project
cd /home/your-account/public_html

# 3. Install npm packages
npm install

# 4. Build production version
npm run build
```

**Or Via Hostinger Control Panel**:

1. Go to hosting dashboard
2. Find "Terminal" or "SSH" section
3. Run the commands above

### Step 5: Set Environment Variables

**Create `.env.local` file** on Hostinger with:

```
NEXTAUTH_SECRET=your-secret-key
SENDGRID_API_KEY=your-sendgrid-key
DATABASE_URL=your-database-url
```

**How to Add Environment Variables**:

1. Via File Manager: Create `.env.local` file
2. Add your sensitive data
3. Save

### Step 6: Start Your Application

**Using PM2 (Recommended - Keeps app running)**:

```bash
# Install PM2
npm install -g pm2

# Start your app
pm2 start npm --name "innovara" -- start

# Save PM2 config
pm2 save

# Enable startup on reboot
pm2 startup
```

**Or Using Node Directly** (Simpler):

```bash
npm start
```

### Step 7: Point Your Domain

1. Buy a domain (GoDaddy, Namecheap, Hostinger, etc.)
2. In domain settings, set nameservers to Hostinger's
3. In Hostinger, point domain to your hosting
4. Wait 24-48 hours for DNS to propagate
5. Visit your domain - website should be live!

### Step 8: Set Up SSL Certificate (HTTPS)

**Hostinger usually provides free SSL**:

1. Log in to Hostinger
2. Go to SSL Certificates
3. Click "Install Free SSL"
4. Wait for installation (5-30 minutes)
5. Your site is now secure (shows lock icon 🔒)

### Step 9: Update After Making Changes

**When you make changes and want to update the live website**:

```bash
# On your local computer:

# 1. Make your changes
# 2. Test locally (npm run dev)
# 3. Commit changes
git add .
git commit -m "Update home page"

# 4. Build production version
npm run build

# 5. Push to Hostinger
git push production main

# 6. On Hostinger server, pull changes
cd /home/your-account/public_html
git pull

# 7. Rebuild
npm run build

# 8. Restart app
pm2 restart innovara
```

---

## Troubleshooting

### Problem 1: "npm: command not found"

**Cause**: Node.js not installed

**Solution**:
1. Download Node.js from [nodejs.org](https://nodejs.org)
2. Install it
3. Restart PowerShell
4. Try again

### Problem 2: "Port 3000 already in use"

**Cause**: Another app is using port 3000

**Solution**:

```bash
# Find what's using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with the number found)
taskkill /PID <PID> /F

# Try again
npm run dev
```

Or just use a different port:

```bash
npm run dev -- -p 3001
```

### Problem 3: "Module not found" error

**Cause**: A dependency is missing

**Solution**:

```bash
# Reinstall all packages
rm -r node_modules
npm install
```

### Problem 4: "Cannot find module '@/components/...'"

**Cause**: Wrong import path

**Solution**:
- Check file location is correct
- Use relative paths: `import from '../components/...'`
- Or use absolute paths with `@` alias (if configured)

### Problem 5: Website looks broken after changes

**Cause**: Syntax error in your code

**Solution**:
1. Check terminal for error message
2. Find the file with error (line number shown)
3. Check for:
   - Missing closing quotes `"`
   - Missing closing brackets `}`
   - Typos in component names

### Problem 6: Styles not updating

**Cause**: Tailwind CSS not rebuilding

**Solution**:
1. Wait a few seconds
2. Hard refresh: Ctrl + Shift + R
3. Restart dev server: Stop (Ctrl + C) and run `npm run dev` again

### Problem 7: Images not showing on production

**Cause**: Wrong image path

**Solution**:
- Use full URLs: `https://example.com/image.jpg`
- Or upload to `/public` folder and use: `/image.jpg`

### Problem 8: Form not sending emails

**Cause**: Email service not configured

**Solution**:
1. Set up email service (SendGrid, Gmail, etc.)
2. Add API keys to `.env.local`
3. Update backend code
4. Test with Postman

### Problem 9: Database connection error

**Cause**: Wrong connection string

**Solution**:
1. Check `.env.local` has correct URL
2. Verify credentials
3. Test connection string
4. Make sure firewall allows connections

### Problem 10: Can't deploy to Hostinger

**Cause**: Missing files or configuration

**Solution**:
1. Make sure all files are uploaded
2. Check `.env.local` is on server
3. Verify dependencies installed: `npm install`
4. Check build succeeds: `npm run build`
5. Look at server logs for errors

---

## Common Tasks Quick Reference

### Add a New Page

1. Create folder: `src/app/new-page/`
2. Create file: `src/app/new-page/page.tsx`
3. Add basic code:

```tsx
export default function NewPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-5xl font-bold">My New Page</h1>
      <p>Content here</p>
    </div>
  )
}
```

4. Add link in header: `<Link href="/new-page">New Page</Link>`

### Change Font Size

```tsx
{/* Small text */}
<p className="text-sm">Small</p>

{/* Medium text */}
<p className="text-base">Medium</p>

{/* Large text */}
<p className="text-2xl">Large</p>

{/* Extra large */}
<p className="text-4xl">Extra Large</p>

{/* Responsive - Mobile 2xl, Desktop 4xl */}
<p className="text-2xl md:text-4xl">Responsive</p>
```

### Change Text Color

```tsx
{/* Blue text */}
<p className="text-primary-700">Blue</p>

{/* White text */}
<p className="text-white">White</p>

{/* Gray text */}
<p className="text-gray-600">Gray</p>

{/* Dark in light mode, light in dark mode */}
<p className="text-black dark:text-white">Theme aware</p>
```

### Add Padding/Margin

```tsx
{/* Add space inside (padding) */}
<div className="p-4">Padded</div>

{/* Add space outside (margin) */}
<div className="m-4">Margin</div>

{/* Top and bottom only */}
<div className="py-8">Vertical padding</div>

{/* Left and right only */}
<div className="px-8">Horizontal padding</div>
```

### Make Button

```tsx
<button className="bg-primary-700 hover:bg-primary-600 text-white px-6 py-3 rounded-lg">
  Click Me
</button>
```

### Make Link to Another Page

```tsx
import Link from 'next/link'

<Link href="/about">Go to About</Link>
```

### Display an Image

```tsx
import Image from 'next/image'

<Image 
  src="/images/my-image.jpg"
  alt="Description"
  width={400}
  height={300}
/>
```

### Add Some Spacing

```tsx
{/* Between sections */}
<section className="py-20">
  Section 1
</section>

<section className="py-20">
  Section 2
</section>

{/* Between elements */}
<div className="space-y-4">
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
  <p>Paragraph 3</p>
</div>
```

---

## Saving and Version Control

### How to Save Your Work

**If using VS Code**:
- Press `Ctrl + S` to save the current file
- All changes automatically reload the website

**Best Practice: Use Git**

```bash
# After making changes:

# 1. See what changed
git status

# 2. Add all changes
git add .

# 3. Save with a message
git commit -m "Update home page text and colors"

# 4. Upload to GitHub (if you have a repo)
git push origin main

# 5. If something breaks, go back to previous version
git revert HEAD
```

**Good Commit Messages**:
- "Update service descriptions"
- "Add new team member"
- "Fix contact form"
- "Change primary color to blue"

---

## Security Tips

### Protect Your Credentials

**Never put in code**:
- API keys
- Database passwords
- Email passwords
- Secret tokens

**Always use `.env.local`**:

```
# .env.local (not uploaded to GitHub)
SENDGRID_API_KEY=sk_test_123456789
DATABASE_PASSWORD=securepassword123
```

Then in code:

```ts
const apiKey = process.env.SENDGRID_API_KEY
```

### Keep Dependencies Updated

```bash
# Check for updates
npm outdated

# Update packages
npm update

# Update specific package
npm install package-name@latest
```

### Validate Form Input

**Never trust user input!**

```ts
export async function POST(request: Request) {
  const { email, message } = await request.json()
  
  // Validate email format
  if (!email.includes('@')) {
    return new Response(JSON.stringify({ error: 'Invalid email' }), { status: 400 })
  }
  
  // Check message length
  if (message.length < 10) {
    return new Response(JSON.stringify({ error: 'Message too short' }), { status: 400 })
  }
  
  // Process only valid data
  // ...
}
```

---

## Performance Tips

### Make Website Faster

1. **Optimize images**:
   - Use Next.js Image component
   - Compress images before uploading
   - Use modern formats (WebP)

2. **Lazy load images**:
   ```tsx
   <Image src="..." loading="lazy" />
   ```

3. **Remove unused code**:
   - Delete components you don't use
   - Delete unused CSS classes

4. **Use caching**:
   - Browser caches static files
   - Set cache headers on Hostinger

5. **Minify code**:
   ```bash
   npm run build  # Already does this
   ```

### Check Performance

Use Google Lighthouse:

1. Open website in Chrome
2. Press F12
3. Go to "Lighthouse" tab
4. Click "Analyze page load"
5. See your score (target: 90+)

---

## Next Steps

### Immediate (Today)

- [ ] Run `npm run dev` and test locally
- [ ] Make one small change (edit a heading)
- [ ] Verify the change appears in browser

### Short Term (This Week)

- [ ] Customize all text on pages
- [ ] Replace images with your own
- [ ] Update contact information
- [ ] Test all links work
- [ ] Test responsive design

### Medium Term (This Month)

- [ ] Set up email service for forms
- [ ] Deploy to Hostinger
- [ ] Point your domain
- [ ] Set up SSL certificate
- [ ] Test live website

### Long Term (Future)

- [ ] Add more pages
- [ ] Add blog section
- [ ] Add analytics
- [ ] Add more services/projects
- [ ] Consider e-commerce features

---

## Getting Help

### Resources

- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **React Docs**: [react.dev](https://react.dev)
- **Tailwind CSS**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Stack Overflow**: [stackoverflow.com](https://stackoverflow.com) - Search your error

### Common Questions

**Q: How do I add a new section to home page?**

A: Copy an existing section, modify the text and content, save.

**Q: Can I use my own images?**

A: Yes! Upload to `/public/images/` and use `/images/filename.jpg`

**Q: How do I change the website name?**

A: Update in `package.json` and wherever "Innovara" is written in the code.

**Q: Can I add animations?**

A: Yes! Check the `AdvancedAnimations.tsx` file and ENHANCEMENT_GUIDE.md for examples.

**Q: How do I check if form works?**

A: Fill it out locally, check console (F12) for success message, or use Postman to test backend.

---

## Conclusion

You now have a professional website that you can:

✅ Customize completely  
✅ Deploy to the internet  
✅ Maintain and update  
✅ Scale with more features  

**Remember**:
- Start simple (just change text)
- Test changes locally before deploying
- Keep backups using Git
- Don't be afraid to experiment!

**Questions?** Refer back to relevant sections or check the official documentation for the tools used.

**Happy building!** 🚀

---

**Last Updated**: November 16, 2025  
**For Innovara Agency**  
**Beginner-Friendly Version 1.0**
