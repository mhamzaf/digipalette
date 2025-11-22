import express from 'express';
import {
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../controllers/testimonialController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { validateSchema, createTestimonialSchema, updateTestimonialSchema } from '../schemas/validationSchemas.js';

const router = express.Router();

// Public routes
router.get('/', asyncHandler(getAllTestimonials));

// Admin routes
router.post('/', authenticateToken, validateSchema(createTestimonialSchema), asyncHandler(createTestimonial));
router.put('/:id', authenticateToken, validateSchema(updateTestimonialSchema), asyncHandler(updateTestimonial));
router.delete('/:id', authenticateToken, asyncHandler(deleteTestimonial));

export default router;
