import express from 'express';
import {
  getAllProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  getProjectCategories,
} from '../controllers/projectController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { validateSchema, createProjectSchema, updateProjectSchema } from '../schemas/validationSchemas.js';

const router = express.Router();

// Public routes
router.get('/', asyncHandler(getAllProjects));
router.get('/categories', asyncHandler(getProjectCategories));
router.get('/:slug', asyncHandler(getProjectBySlug));

// Admin routes
router.post('/', authenticateToken, validateSchema(createProjectSchema), asyncHandler(createProject));
router.put('/:id', authenticateToken, validateSchema(updateProjectSchema), asyncHandler(updateProject));
router.delete('/:id', authenticateToken, asyncHandler(deleteProject));

export default router;
