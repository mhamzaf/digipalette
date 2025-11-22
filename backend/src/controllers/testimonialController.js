import Testimonial from '../models/Testimonial.js';
import APIError from '../utils/errorHandler.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { getCache, setCache, deleteCache } from '../config/redis.js';

// Public: Get all testimonials
export const getAllTestimonials = asyncHandler(async (req, res) => {
  const { featured } = req.query;

  const cacheKey = featured ? 'testimonials_featured' : 'testimonials_all';
  const cached = await getCache(cacheKey);
  if (cached) {
    return res.json({
      success: true,
      message: 'Testimonials retrieved from cache',
      data: cached,
    });
  }

  const query = { isActive: true };
  if (featured === 'true') query.featured = true;

  const testimonials = await Testimonial.find(query).sort('order');

  await setCache(cacheKey, testimonials, 3600);

  res.json({
    success: true,
    data: testimonials,
  });
});

// Admin: Create testimonial
export const createTestimonial = asyncHandler(async (req, res) => {
  const testimonialData = req.validatedData;

  const testimonial = new Testimonial(testimonialData);
  await testimonial.save();

  // Invalidate cache
  await deleteCache('testimonials_all');
  await deleteCache('testimonials_featured');

  res.status(201).json({
    success: true,
    message: 'Testimonial created successfully',
    data: testimonial,
  });
});

// Admin: Update testimonial
export const updateTestimonial = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const updateData = req.validatedData;

  const testimonial = await Testimonial.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!testimonial) {
    throw new APIError(404, 'Testimonial not found');
  }

  // Invalidate cache
  await deleteCache('testimonials_all');
  await deleteCache('testimonials_featured');

  res.json({
    success: true,
    message: 'Testimonial updated successfully',
    data: testimonial,
  });
});

// Admin: Delete testimonial
export const deleteTestimonial = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const testimonial = await Testimonial.findByIdAndDelete(id);

  if (!testimonial) {
    throw new APIError(404, 'Testimonial not found');
  }

  // Invalidate cache
  await deleteCache('testimonials_all');
  await deleteCache('testimonials_featured');

  res.json({
    success: true,
    message: 'Testimonial deleted successfully',
  });
});
