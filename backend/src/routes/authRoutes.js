import express from 'express';
import {
  register,
  login,
  refreshAccessToken,
  getProfile,
  changePassword,
  logout,
} from '../controllers/authController.js';
import { authenticateToken, authenticateRefreshToken } from '../middlewares/authMiddleware.js';
import { asyncHandler } from '../utils/errorHandler.js';
import { validateSchema, loginSchema, changePasswordSchema } from '../schemas/validationSchemas.js';

const router = express.Router();

// Public routes
router.post('/register', validateSchema(loginSchema), asyncHandler(register));
router.post('/login', validateSchema(loginSchema), asyncHandler(login));
router.post('/refresh-token', authenticateRefreshToken, asyncHandler(refreshAccessToken));

// Protected routes
router.get('/profile', authenticateToken, asyncHandler(getProfile));
router.post('/change-password', authenticateToken, validateSchema(changePasswordSchema), asyncHandler(changePassword));
router.post('/logout', authenticateToken, asyncHandler(logout));

export default router;
