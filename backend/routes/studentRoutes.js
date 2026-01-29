import express from 'express';
const router = express.Router();
import {
    getMyProfile,
    updateMyProfile,
    getMyApplications, // <-- Import the new function
} from '../controllers/studentController.js';
import { protect } from '../middleware/authMiddleware.js';

// All routes in this file are for a logged-in user, so we protect them all.
router.use(protect);

// Routes for profile management
router.route('/profile')
    .get(getMyProfile)
    .put(updateMyProfile);

// Route for application history
router.get('/applications', getMyApplications); // <-- ADD THE NEW ROUTE HERE

export default router;