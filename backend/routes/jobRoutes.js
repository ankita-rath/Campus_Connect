import express from 'express';
const router = express.Router();
import {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
    applyToJob,
    addJobComment,
} from '../controllers/jobController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

// Get all active jobs (accessible to all logged-in users)
router.get('/', protect, getAllJobs);

// Get a single job by ID (accessible to all logged-in users)
router.get('/:id', protect, getJobById);

// Create a new job (Admin only)
router.post('/', protect, admin, createJob);

// Update a job (Admin only)
router.put('/:id', protect, admin, updateJob);

// Delete a job (Admin only)
router.delete('/:id', protect, admin, deleteJob);

// Apply to a job (Student only)
router.post('/:id/apply', protect, applyToJob);

// Add a comment to a job (All logged-in users)
router.post('/:id/comments', protect, addJobComment);

export default router;