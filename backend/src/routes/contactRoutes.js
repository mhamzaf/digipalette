import express from 'express';
import {
  submitContactForm,
  getAllContacts,
  getContact,
  updateContactStatus,
  deleteContact,
  getContactStats,
  archiveContacts,
} from '../controllers/contactController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { validateSchema, contactFormSchema } from '../schemas/validationSchemas.js';

const router = express.Router();

// Public route
router.post('/', validateSchema(contactFormSchema), asyncHandler(submitContactForm));

// Admin routes
router.get('/admin/list', authenticateToken, asyncHandler(getAllContacts));
router.get('/admin/stats', authenticateToken, asyncHandler(getContactStats));
router.get('/admin/:id', authenticateToken, asyncHandler(getContact));
router.put('/admin/:id', authenticateToken, asyncHandler(updateContactStatus));
router.delete('/admin/:id', authenticateToken, asyncHandler(deleteContact));
router.post('/admin/bulk/archive', authenticateToken, asyncHandler(archiveContacts));

export default router;
