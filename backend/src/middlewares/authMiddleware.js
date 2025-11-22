import { verifyAccessToken } from '../utils/tokenGenerator.js';
import APIError from '../utils/errorHandler.js';

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    throw new APIError(401, 'No token provided');
  }

  try {
    const decoded = verifyAccessToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    throw new APIError(401, 'Invalid or expired token');
  }
};

export const authenticateRefreshToken = (req, res, next) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new APIError(401, 'No refresh token provided');
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    req.user = decoded;
    next();
  } catch (error) {
    throw new APIError(401, 'Invalid or expired refresh token');
  }
};

export const authorizeAdmin = (req, res, next) => {
  if (!req.user) {
    throw new APIError(401, 'User not authenticated');
  }

  next();
};
