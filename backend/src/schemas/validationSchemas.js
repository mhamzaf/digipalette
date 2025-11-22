import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, 'Password must be at least 6 characters'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const createServiceSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  slug: z.string().toLowerCase(),
  description: z.string().min(10, 'Description is required'),
  shortDescription: z.string().max(160),
  icon: z.string(),
  features: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })),
  pricing: z.object({
    startingPrice: z.number().positive(),
  }),
  timeframe: z.object({
    duration: z.number().positive(),
    unit: z.enum(['days', 'weeks', 'months']),
  }),
});

export const updateServiceSchema = createServiceSchema.partial();

export const createProjectSchema = z.object({
  title: z.string().min(3, 'Title is required'),
  slug: z.string().toLowerCase(),
  description: z.string().min(10, 'Description is required'),
  category: z.string(),
  technologies: z.array(z.string()),
  client: z.object({
    name: z.string(),
    industry: z.string(),
  }).optional(),
  year: z.number(),
});

export const updateProjectSchema = createProjectSchema.partial();

export const createTestimonialSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  role: z.string().min(2, 'Role is required'),
  company: z.string().min(2, 'Company is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  rating: z.number().min(1).max(5),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

export const createBlogSchema = z.object({
  title: z.string().min(5, 'Title is required'),
  slug: z.string().toLowerCase(),
  content: z.string().min(50, 'Content must be at least 50 characters'),
  excerpt: z.string().max(160),
  category: z.string(),
  tags: z.array(z.string()).optional(),
  author: z.object({
    name: z.string(),
    email: z.string().email(),
  }).optional(),
});

export const updateBlogSchema = createBlogSchema.partial();

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email address'),
  service: z.string().min(2, 'Service is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  phone: z.string().optional(),
  company: z.string().optional(),
  budget: z.string().optional(),
  timeline: z.string().optional(),
});

export const validateSchema = (schema) => {
  return (req, res, next) => {
    try {
      const validated = schema.parse(req.body);
      req.validatedData = validated;
      next();
    } catch (error) {
      const errors = error.errors.reduce((acc, err) => {
        acc[err.path.join('.')] = err.message;
        return acc;
      }, {});

      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }
  };
};
