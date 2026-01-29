import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import Application from '../models/applicationModel.js'; // <-- IMPORT APPLICATION MODEL

// @desc    Get student's own profile
// @route   GET /api/student/profile
// @access  Private/Student
const getMyProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Update student's own profile
// @route   PUT /api/student/profile
// @access  Private/Student
const updateMyProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (user) {
        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;
        user.profile.branch = req.body.branch || user.profile.branch;
        user.profile.year = req.body.year || user.profile.year;
        user.profile.cgpa = req.body.cgpa || user.profile.cgpa;
        user.profile.skills = req.body.skills || user.profile.skills;
        user.profile.resume = req.body.resume || user.profile.resume;
        user.profile.projects = req.body.projects || user.profile.projects;
        user.profile.achievements = req.body.achievements || user.profile.achievements;
        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            profile: updatedUser.profile,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Get all applications for the logged-in student
// @route   GET /api/student/applications
// @access  Private/Student
const getMyApplications = asyncHandler(async (req, res) => {
    const applications = await Application.find({ student: req.user._id })
        .populate('job', 'title company') // <-- Populate job details
        .sort({ createdAt: -1 }); // Show newest first
    res.json(applications);
});

export {
    getMyProfile,
    updateMyProfile,
    getMyApplications, // <-- Add the new function to exports
};