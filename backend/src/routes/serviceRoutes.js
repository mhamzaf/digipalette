import express from 'express';
import {
  getAllServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
  updateServiceOrder,
} from '../controllers/serviceController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { validateSchema, createServiceSchema, updateServiceSchema } from '../schemas/validationSchemas.js';

const router = express.Router();

// Public routes
router.get('/', asyncHandler(getAllServices));
router.get('/:slug', asyncHandler(getServiceBySlug));

// Admin routes
router.post('/', authenticateToken, validateSchema(createServiceSchema), asyncHandler(createService));
router.put('/:id', authenticateToken, validateSchema(updateServiceSchema), asyncHandler(updateService));
router.delete('/:id', authenticateToken, asyncHandler(deleteService));
router.post('/bulk/order', authenticateToken, asyncHandler(updateServiceOrder));

export default router;
