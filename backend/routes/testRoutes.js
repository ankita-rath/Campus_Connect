import express from 'express';
import Job from '../models/jobModel.js';
const router = express.Router();

// This is a simple, unprotected route for debugging.
router.get('/job/:id', async (req, res) => {
    try {
        console.log(`--- DEBUG: Testing route /test/job/${req.params.id} ---`);
        const job = await Job.findById(req.params.id);
        if (job) {
            console.log('--- DEBUG: Job found successfully! ---');
            res.status(200).json(job);
        } else {
            console.log('--- DEBUG: Job NOT found with this ID. ---');
            res.status(404).json({ message: 'DEBUG: Job not found with this ID' });
        }
    } catch (error) {
        console.error('--- DEBUG: An error occurred in the test route! ---', error);
        res.status(500).json({ message: 'DEBUG: Server error', error: error.message });
    }
});

export default router;