import express from 'express';
const router = express.Router();
import {
    getDashboardStats,
    getAllStudents,
    approveStudent,
    deleteStudent,
    getJobApplicants,
    downloadApplicantsData, // <-- Import the new function
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

// All routes in this file are protected and for admins only
router.use(protect);
router.use(admin);

// --- Dashboard Routes ---
router.get('/stats', getDashboardStats);

// --- Student Management Routes ---
router.get('/students', getAllStudents);
router.put('/students/:id/approve', approveStudent);
router.delete('/students/:id', deleteStudent);

// --- Job/Application Management Routes ---
router.get('/jobs/:id/applications', getJobApplicants);
router.get('/jobs/:id/download', downloadApplicantsData); // <-- ADD THE NEW ROUTE HERE

export default router;