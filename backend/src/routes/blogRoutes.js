import express from 'express';
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  getBlogCategories,
  getAllBlogTags,
} from '../controllers/blogController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { validateSchema, createBlogSchema, updateBlogSchema } from '../schemas/validationSchemas.js';

const router = express.Router();

// Public routes
router.get('/', asyncHandler(getAllBlogPosts));
router.get('/categories', asyncHandler(getBlogCategories));
router.get('/tags', asyncHandler(getAllBlogTags));
router.get('/:slug', asyncHandler(getBlogPostBySlug));

// Admin routes
router.post('/', authenticateToken, validateSchema(createBlogSchema), asyncHandler(createBlogPost));
router.put('/:id', authenticateToken, validateSchema(updateBlogSchema), asyncHandler(updateBlogPost));
router.delete('/:id', authenticateToken, asyncHandler(deleteBlogPost));

export default router;
