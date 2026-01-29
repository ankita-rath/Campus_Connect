import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Job', // A reference to the Job being applied for
    },
    student: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // A reference to the User (student) who applied
    },
    status: {
        type: String,
        enum: ['Applied', 'Under Review', 'Shortlisted', 'Rejected'],
        default: 'Applied',
    },
    // This stores a snapshot of the student's profile at the time of application.
    // This is important because a student might update their profile later,
    // but the company should see the profile as it was when they applied.
    applicationProfile: {
        name: String,
        email: String,
        rollNumber: String,
        branch: String,
        year: Number,
        cgpa: Number,
        skills: [String],
        resume: String // URL of the resume at the time of application
    }
}, {
    timestamps: true,
});

// This index ensures that a student can apply to the same job only once.
applicationSchema.index({ job: 1, student: 1 }, { unique: true });

const Application = mongoose.model('Application', applicationSchema);

export default Application;