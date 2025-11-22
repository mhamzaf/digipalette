import bcryptjs from 'bcryptjs';
import Admin from '../models/Admin.js';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../utils/tokenGenerator.js';
import APIError from '../utils/errorHandler.js';
import { asyncHandler } from '../utils/errorHandler.js';

export const register = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;

  // Check if admin exists
  const existingAdmin = await Admin.findOne({ email });
  if (existingAdmin) {
    throw new APIError(400, 'Admin already exists');
  }

  // Hash password
  const hashedPassword = await bcryptjs.hash(password, 10);

  // Create admin
  const admin = new Admin({
    email,
    password: hashedPassword,
    name,
  });

  await admin.save();

  res.status(201).json({
    success: true,
    message: 'Admin registered successfully',
    data: {
      id: admin._id,
      email: admin.email,
      name: admin.name,
    },
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Find admin
  const admin = await Admin.findOne({ email });
  if (!admin) {
    throw new APIError(401, 'Invalid credentials');
  }

  // Check password
  const isPasswordValid = await bcryptjs.compare(password, admin.password);
  if (!isPasswordValid) {
    throw new APIError(401, 'Invalid credentials');
  }

  if (!admin.isActive) {
    throw new APIError(403, 'Account is deactivated');
  }

  // Generate tokens
  const accessToken = generateAccessToken(admin._id, admin.email);
  const refreshToken = generateRefreshToken(admin._id, admin.email);

  // Save refresh token
  admin.refreshTokens.push({ token: refreshToken });
  admin.lastLogin = new Date();
  await admin.save();

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      id: admin._id,
      email: admin.email,
      name: admin.name,
      accessToken,
      refreshToken,
    },
  });
});

export const refreshAccessToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new APIError(401, 'Refresh token is required');
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const admin = await Admin.findById(decoded.userId);

    if (!admin) {
      throw new APIError(401, 'Admin not found');
    }

    // Check if refresh token exists
    const tokenExists = admin.refreshTokens.some(
      (t) => t.token === refreshToken
    );
    if (!tokenExists) {
      throw new APIError(401, 'Invalid refresh token');
    }

    // Generate new tokens
    const newAccessToken = generateAccessToken(admin._id, admin.email);
    const newRefreshToken = generateRefreshToken(admin._id, admin.email);

    // Update refresh tokens
    admin.refreshTokens = admin.refreshTokens.filter(
      (t) => t.token !== refreshToken
    );
    admin.refreshTokens.push({ token: newRefreshToken });
    await admin.save();

    res.json({
      success: true,
      message: 'Token refreshed',
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    throw new APIError(401, 'Invalid refresh token');
  }
});

export const getProfile = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.user.userId).select('-password');

  if (!admin) {
    throw new APIError(404, 'Admin not found');
  }

  res.json({
    success: true,
    data: admin,
  });
});

export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.user.userId);

  if (!admin) {
    throw new APIError(404, 'Admin not found');
  }

  // Verify current password
  const isPasswordValid = await bcryptjs.compare(
    currentPassword,
    admin.password
  );
  if (!isPasswordValid) {
    throw new APIError(401, 'Current password is incorrect');
  }

  // Hash new password
  admin.password = await bcryptjs.hash(newPassword, 10);
  await admin.save();

  res.json({
    success: true,
    message: 'Password changed successfully',
  });
});

export const logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  const admin = await Admin.findById(req.user.userId);

  if (admin && refreshToken) {
    admin.refreshTokens = admin.refreshTokens.filter(
      (t) => t.token !== refreshToken
    );
    await admin.save();
  }

  res.json({
    success: true,
    message: 'Logged out successfully',
  });
});
