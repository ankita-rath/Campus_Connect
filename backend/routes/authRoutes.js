import express from 'express';
const router = express.Router();
import {
  registerUser,
  loginUser,
  logoutUser,
  getMe
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// Private routes (require a valid token)
router.post('/logout', protect, logoutUser);
router.get('/me', protect, getMe);

export default router;