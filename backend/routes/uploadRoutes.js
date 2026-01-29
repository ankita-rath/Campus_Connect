import express from 'express';
import upload from '../middleware/uploadMiddleware.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadResume, uploadPhoto } from '../controllers/uploadController.js';

const router = express.Router();

router.post(
    '/resume',
    protect,
    upload.single('resume'), // 'resume' is the field name from the form
    uploadResume
);

router.post(
    '/photo',
    protect,
    upload.single('photo'), // 'photo' is the field name from the form
    uploadPhoto
);

export default router;