import asyncHandler from 'express-async-handler';
import Job from '../models/jobModel.js';
import User from '../models/userModel.js';
import Application from '../models/applicationModel.js';

// @desc    Create a new job
const createJob = asyncHandler(async (req, res) => {
    const { title, company, location, salaryRange, description, eligibility } = req.body;
    const job = new Job({ title, company, location, salaryRange, description, eligibility, postedBy: req.user._id });
    const createdJob = await job.save();
    res.status(201).json(createdJob);
});

// @desc    Get all active jobs
const getAllJobs = asyncHandler(async (req, res) => {
    const jobs = await Job.find({ status: 'active' }).sort({ createdAt: -1 });
    res.json(jobs);
});

// @desc    Get a single job by ID (This is our new, working version)
const getJobById = asyncHandler(async (req, res) => {
    if (!req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
        res.status(400);
        throw new Error('Invalid Job ID format');
    }
    const job = await Job.findById(req.params.id);
    if (job) {
        // Manually and safely populate user data for comments
        const populatedComments = await Promise.all(
            job.comments.map(async (comment) => {
                const user = await User.findById(comment.user).select('name role');
                if (user) {
                    return { ...comment.toObject(), user: { name: user.name, role: user.role } };
                }
                return { ...comment.toObject(), user: { name: 'Deleted User', role: 'student' } };
            })
        );
        const jobObject = job.toObject();
        jobObject.comments = populatedComments;
        res.json(jobObject);
    } else {
        res.status(404);
        throw new Error('Job not found with that ID');
    }
});

// @desc    Update a job
const updateJob = asyncHandler(async (req, res) => {
    const { title, company, location, salaryRange, description, eligibility, status } = req.body;
    const job = await Job.findById(req.params.id);
    if (job) {
        job.title = title || job.title;
        job.company = company || job.company;
        job.location = location || job.location;
        job.salaryRange = salaryRange || job.salaryRange;
        job.description = description || job.description;
        job.eligibility = eligibility || job.eligibility;
        job.status = status || job.status;
        const updatedJob = await job.save();
        res.json(updatedJob);
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Delete a job
const deleteJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (job) {
        await job.deleteOne();
        await Application.deleteMany({ job: req.params.id });
        res.json({ message: 'Job removed' });
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

// @desc    Apply for a job
const applyToJob = asyncHandler(async (req, res) => {
    const job = await Job.findById(req.params.id);
    const student = await User.findById(req.user._id);
    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }
    const alreadyApplied = await Application.findOne({ job: job._id, student: student._id });
    if (alreadyApplied) {
        res.status(400);
        throw new Error('You have already applied for this job');
    }
    if (student.profile.cgpa < job.eligibility.minCGPA) {
        res.status(400);
        throw new Error(`Your CGPA (${student.profile.cgpa}) is below the required minimum of ${job.eligibility.minCGPA}`);
    }
    if (!job.eligibility.eligibleBranches.includes(student.profile.branch)) {
        res.status(400);
        throw new Error(`Your branch (${student.profile.branch}) is not eligible for this job`);
    }
    const application = await Application.create({
        job: job._id,
        student: student._id,
        applicationProfile: {
            name: student.name,
            email: student.email,
            rollNumber: student.profile.rollNumber,
            branch: student.profile.branch,
            year: student.profile.year,
            cgpa: student.profile.cgpa,
            skills: student.profile.skills,
            resume: student.profile.resume,
        }
    });
    res.status(201).json({ message: 'Applied successfully', application });
});

// @desc    Add a comment to a job's discussion forum
const addJobComment = asyncHandler(async (req, res) => {
    const { text } = req.body;
    const job = await Job.findById(req.params.id);
    if (job) {
        const comment = { text, name: req.user.name, user: req.user._id };
        job.comments.push(comment);
        await job.save();
        const newComment = job.comments[job.comments.length - 1];
        const populatedComment = {
            ...newComment.toObject(),
            user: { _id: req.user._id, name: req.user.name, role: req.user.role }
        };
        res.status(201).json(populatedComment);
    } else {
        res.status(404);
        throw new Error('Job not found');
    }
});

export {
    createJob,
    getAllJobs,
    getJobById,
    updateJob,
    deleteJob,
    applyToJob,
    addJobComment,
};