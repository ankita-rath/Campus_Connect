import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';

// @desc    Upload a resume
// @route   POST /api/uploads/resume
// @access  Private/Student
const uploadResume = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        if (req.file) {
            user.profile.resume = `/${req.file.path}`;
            const updatedUser = await user.save();
            res.json({
                message: 'Resume uploaded successfully',
                resumeUrl: updatedUser.profile.resume,
            });
        } else {
            res.status(400);
            throw new Error('Please upload a file');
        }
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Upload a profile photo
// @route   POST /api/uploads/photo
// @access  Private/Student
const uploadPhoto = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        if (req.file) {
            user.profile.photoUrl = `/${req.file.path}`;
            const updatedUser = await user.save();
            res.json({
                message: 'Photo uploaded successfully',
                photoUrl: updatedUser.profile.photoUrl,
            });
        } else {
            res.status(400);
            throw new Error('Please upload a file');
        }
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

export { uploadResume, uploadPhoto };