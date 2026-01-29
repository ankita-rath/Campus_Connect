import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // Reference to the user who made the comment
    },
    name: {
        type: String,
        required: true,
    },
    text: {
        type: String,
        required: true,
    },
}, {
    timestamps: true
});

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    company: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    salaryRange: {
        type: String,
    },
    description: {
        type: String,
        required: true,
    },
    eligibility: {
        minCGPA: {
            type: Number,
            default: 0,
        },
        eligibleBranches: {
            type: [String], // An array of strings, e.g., ["Computer Science", "Electronics"]
            required: true,
        },
    },
    status: {
        type: String,
        enum: ['active', 'closed'],
        default: 'active',
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User', // Reference to the admin who posted the job
    },
    comments: [commentSchema], // An array of comments using the schema defined above
}, {
    timestamps: true,
});

const Job = mongoose.model('Job', jobSchema);

export default Job;