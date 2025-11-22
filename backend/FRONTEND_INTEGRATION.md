# 🔗 Frontend to Backend Integration Guide

This guide explains how to connect your existing Next.js frontend to the Innovara backend API.

---

## 📋 Table of Contents
1. [Setup](#setup)
2. [Environment Variables](#environment-variables)
3. [API Service Client](#api-service-client)
4. [Integrate Services](#integrate-services)
5. [Update Components](#update-components)
6. [Connect Contact Form](#connect-contact-form)
7. [Error Handling](#error-handling)
8. [Testing](#testing)

---

## Setup

### 1. Update Frontend .env

```env
# Development
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=Innovara

# Production (when deployed)
# NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
```

### 2. Install Required Packages

Your frontend already has everything needed:
- ✅ `fetch` (built-in)
- ✅ `axios` (optional, if you want)

Optional: Install axios for easier HTTP requests
```bash
npm install axios
```

---

## Environment Variables

### Development Setup

Create `.env.local` in your frontend root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_APP_NAME=Innovara
NEXT_PUBLIC_ENABLE_ADMIN=true
```

### Production Setup

Create `.env.production`:

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
NEXT_PUBLIC_APP_NAME=Innovara
NEXT_PUBLIC_ENABLE_ADMIN=false
```

---

## API Service Client

### Create API Service File

Create `src/lib/api.ts`:

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface RequestOptions extends RequestInit {
  body?: any;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Record<string, string>;
}

export async function apiCall<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<ApiResponse<T>> {
  const { body, ...init } = options;

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        ...init.headers,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Auth APIs
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    apiCall('/auth/login', { method: 'POST', body: credentials }),

  profile: (token: string) =>
    apiCall('/auth/profile', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
    }),

  changePassword: (data: any, token: string) =>
    apiCall('/auth/change-password', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: data,
    }),
};

// Services APIs
export const servicesAPI = {
  getAll: () => apiCall('/services', { method: 'GET' }),
  getBySlug: (slug: string) => apiCall(`/services/${slug}`, { method: 'GET' }),
};

// Projects APIs
export const projectsAPI = {
  getAll: (filters?: { category?: string; featured?: boolean }) =>
    apiCall('/projects', {
      method: 'GET',
      body: filters,
    }),
  getBySlug: (slug: string) => apiCall(`/projects/${slug}`, { method: 'GET' }),
  getCategories: () => apiCall('/projects/categories', { method: 'GET' }),
};

// Testimonials APIs
export const testimonialsAPI = {
  getAll: (featured?: boolean) =>
    apiCall(`/testimonials${featured ? '?featured=true' : ''}`, { method: 'GET' }),
};

// Blog APIs
export const blogAPI = {
  getAll: (filters?: { category?: string; page?: number; limit?: number }) => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    return apiCall(`/blog?${params.toString()}`, { method: 'GET' });
  },
  getBySlug: (slug: string) => apiCall(`/blog/${slug}`, { method: 'GET' }),
  getCategories: () => apiCall('/blog/categories', { method: 'GET' }),
};

// Contact APIs
export const contactAPI = {
  submit: (data: any) => apiCall('/contact', { method: 'POST', body: data }),
};
```

---

## Integrate Services

### Update Home Page

Replace hardcoded data in `src/app/page.tsx` with API calls:

```typescript
import { servicesAPI, projectsAPI, testimonialsAPI } from '@/lib/api';

async function getServices() {
  try {
    const response = await servicesAPI.getAll();
    return response.data || [];
  } catch (error) {
    console.error('Failed to fetch services:', error);
    return [];
  }
}

async function getProjects() {
  try {
    const response = await projectsAPI.getAll();
    return response.data || [];
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    return [];
  }
}

async function getTestimonials() {
  try {
    const response = await testimonialsAPI.getAll(true); // featured only
    return response.data || [];
  } catch (error) {
    console.error('Failed to fetch testimonials:', error);
    return [];
  }
}

export default async function Home() {
  const services = await getServices();
  const projects = await getProjects();
  const testimonials = await getTestimonials();

  return (
    <main>
      {/* Hero Section */}
      {/* Services Section */}
      {services.map(service => (
        <ServiceCard key={service._id} service={service} />
      ))}
      {/* Projects Section */}
      {projects.map(project => (
        <ProjectCard key={project._id} project={project} />
      ))}
      {/* Testimonials Section */}
      {testimonials.map(testimonial => (
        <TestimonialCard key={testimonial._id} testimonial={testimonial} />
      ))}
    </main>
  );
}
```

### Update Services Page

```typescript
'use client';

import { useEffect, useState } from 'react';
import { servicesAPI } from '@/lib/api';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await servicesAPI.getAll();
        setServices(response.data || []);
      } catch (error) {
        console.error('Failed to fetch services:', error);
      } finally {
        setLoading(false);
      }
    }
    loadServices();
  }, []);

  if (loading) return <div>Loading services...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map(service => (
        <ServiceCard key={service._id} service={service} />
      ))}
    </div>
  );
}
```

---

## Update Components

### Update ServiceCard Component

Modify `src/components/cards/ServiceCard.tsx`:

```typescript
interface Service {
  _id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  image?: { url: string };
}

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`}>
      {/* Use service.image?.url if available */}
      {service.image?.url && (
        <img src={service.image.url} alt={service.title} />
      )}
    </Link>
  );
}
```

### Update ProjectCard Component

```typescript
interface Project {
  _id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  images?: Array<{ url: string }>;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`}>
      {/* Use first image if available */}
      {project.images?.[0]?.url && (
        <img src={project.images[0].url} alt={project.title} />
      )}
    </Link>
  );
}
```

---

## Connect Contact Form

### Update Contact Form

Update `src/app/contact/page.tsx`:

```typescript
'use client';

import { useState } from 'react';
import { contactAPI } from '@/lib/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
    phone: '',
    company: '',
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await contactAPI.submit(formData);
      
      if (response.success) {
        setMessage('✅ Your message has been sent successfully!');
        setFormData({
          name: '',
          email: '',
          service: '',
          message: '',
          phone: '',
          company: '',
        });
      } else {
        setMessage('❌ Failed to send message. Please try again.');
      }
    } catch (error: any) {
      setMessage(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <select
        name="service"
        value={formData.service}
        onChange={handleChange}
        required
      >
        <option value="">Select Service</option>
        <option value="Web Development">Web Development</option>
        <option value="Mobile App">Mobile App</option>
        <option value="UI/UX Design">UI/UX Design</option>
        {/* Add more from backend */}
      </select>
      <textarea
        name="message"
        placeholder="Your Message"
        value={formData.message}
        onChange={handleChange}
        required
      />
      <input
        type="tel"
        name="phone"
        placeholder="Phone (optional)"
        value={formData.phone}
        onChange={handleChange}
      />
      <input
        type="text"
        name="company"
        placeholder="Company (optional)"
        value={formData.company}
        onChange={handleChange}
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </button>
      {message && <p>{message}</p>}
    </form>
  );
}
```

---

## Error Handling

### Create Error Boundary

Create `src/components/ErrorBoundary.tsx`:

```typescript
'use client';

import { useEffect } from 'react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
        <p className="text-gray-600 mb-6">{error.message}</p>
        <button
          onClick={() => reset()}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
```

---

## Testing

### Test Backend Connection

Add this to your page temporarily:

```typescript
'use client';

import { useEffect } from 'react';
import { servicesAPI } from '@/lib/api';

export default function TestPage() {
  useEffect(() => {
    async function test() {
      try {
        const response = await servicesAPI.getAll();
        console.log('✅ Backend connected! Services:', response.data);
      } catch (error) {
        console.error('❌ Backend connection failed:', error);
      }
    }
    test();
  }, []);

  return <div>Check console for API test results</div>;
}
```

### Postman Testing

1. Import the Postman collection
2. Set `BASE_URL` to `http://localhost:5000/api`
3. Test each endpoint
4. Copy successful responses for testing

---

## Admin Dashboard Setup (Optional)

If you want an admin dashboard in your frontend:

### Create Admin Login Page

Create `src/app/admin/login/page.tsx`:

```typescript
'use client';

import { useState } from 'react';
import { authAPI } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authAPI.login(credentials);
      
      if (response.success) {
        // Save tokens to localStorage
        localStorage.setItem('accessToken', response.data?.accessToken);
        localStorage.setItem('refreshToken', response.data?.refreshToken);
        
        // Redirect to admin panel
        router.push('/admin/dashboard');
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Email"
        value={credentials.email}
        onChange={(e) =>
          setCredentials({ ...credentials, email: e.target.value })
        }
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={credentials.password}
        onChange={(e) =>
          setCredentials({ ...credentials, password: e.target.value })
        }
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

---

## Running Both Frontend & Backend

### Terminal 1: Backend
```bash
cd backend
npm run dev
```

### Terminal 2: Frontend
```bash
npm run dev
```

### Expected Output
- Backend: `🚀 Server running on http://localhost:5000`
- Frontend: `▲ Next.js 15.3.1 Local: http://localhost:3000`

---

## Troubleshooting

### CORS Errors

**Error**: `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution**: 
1. Check `FRONTEND_URL` in backend `.env`
2. Ensure it matches your frontend URL
3. Restart backend server

### 404 Errors

**Error**: `Cannot GET /api/services`

**Solution**:
1. Check backend is running
2. Verify `NEXT_PUBLIC_API_URL` in frontend `.env`
3. Check API endpoint spelling

### Connection Refused

**Error**: `connect ECONNREFUSED 127.0.0.1:5000`

**Solution**:
1. Start backend: `npm run dev` in backend folder
2. Check PORT in `.env`
3. Ensure no firewall blocking

### Token Expired

**Solution**: Implement token refresh in API client

---

## Performance Tips

1. **Cache API Responses**: Use React Query or SWR
2. **Lazy Load Components**: Use Next.js dynamic imports
3. **Optimize Images**: Use Image component from Next.js
4. **Minimize Bundle**: Tree-shake unused dependencies

---

## Security Tips

1. **Never expose API secrets** in frontend code
2. **Use HTTPS** in production
3. **Validate on both** frontend and backend
4. **Sanitize user input** before sending
5. **Store tokens securely** (not in localStorage for sensitive apps)

---

## Next Steps

1. ✅ Backend running on http://localhost:5000
2. ✅ Frontend running on http://localhost:3000
3. ✅ Update Home page to use backend data
4. ✅ Update Services page
5. ✅ Connect Contact form
6. ✅ Test all endpoints with Postman
7. ✅ Deploy when ready

---

**Integration Complete!** 🎉

Your frontend and backend are now connected and ready for production deployment.
