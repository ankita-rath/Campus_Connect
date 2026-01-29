import asyncHandler from 'express-async-handler';
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';
import User from '../models/userModel.js';
import Job from '../models/jobModel.js';
import Application from '../models/applicationModel.js';

// ... (keep getDashboardStats, getAllStudents, approveStudent, deleteStudent exactly as they are)
const getDashboardStats = asyncHandler(async (req, res) => {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const activeJobs = await Job.countDocuments({ status: 'active' });
    const totalApplications = await Application.countDocuments({});
    const placedStudents = await User.countDocuments({ role: 'student', 'profile.isPlaced': true });
    const placementRate = totalStudents > 0 ? ((placedStudents / totalStudents) * 100).toFixed(0) : 0;
    res.json({ totalStudents, activeJobs, applications: totalApplications, placementRate: `${placementRate}%` });
});
const getAllStudents = asyncHandler(async (req, res) => {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
});
const approveStudent = asyncHandler(async (req, res) => {
    const student = await User.findById(req.params.id);
    if (student && student.role === 'student') {
        student.status = 'approved';
        const updatedStudent = await student.save();
        res.json({ _id: updatedStudent._id, name: updatedStudent.name, email: updatedStudent.email, status: updatedStudent.status });
    } else {
        res.status(404);
        throw new Error('Student not found');
    }
});
const deleteStudent = asyncHandler(async (req, res) => {
    const student = await User.findById(req.params.id);
    if (student && student.role === 'student') {
        await student.deleteOne();
        res.json({ message: 'Student removed' });
    } else {
        res.status(404);
        throw new Error('Student not found');
    }
});
const getJobApplicants = asyncHandler(async (req, res) => {
    const applications = await Application.find({ job: req.params.id });
    if (applications) {
        res.json(applications);
    } else {
        res.status(404);
        throw new Error('Could not find applications for this job');
    }
});


// @desc    Download applicant data for a specific job
// @route   GET /api/admin/jobs/:id/download?format=excel
// @access  Private/Admin
const downloadApplicantsData = asyncHandler(async (req, res) => {
    const { format } = req.query; // Get format from query params (e.g., 'excel' or 'pdf')
    const jobId = req.params.id;

    const job = await Job.findById(jobId);
    if (!job) {
        res.status(404);
        throw new Error('Job not found');
    }

    const applications = await Application.find({ job: jobId });
    const fileName = `applicants-${job.title.replace(/\s+/g, '-')}.xlsx`;
    
    if (format === 'excel') {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Applicants');

        // Define columns
        worksheet.columns = [
            { header: 'Name', key: 'name', width: 30 },
            { header: 'Email', key: 'email', width: 30 },
            { header: 'Roll Number', key: 'rollNumber', width: 20 },
            { header: 'Branch', key: 'branch', width: 25 },
            { header: 'CGPA', key: 'cgpa', width: 10 },
            { header: 'Skills', key: 'skills', width: 50 },
        ];

        // Add rows
        applications.forEach(app => {
            worksheet.addRow({
                name: app.applicationProfile.name,
                email: app.applicationProfile.email,
                rollNumber: app.applicationProfile.rollNumber,
                branch: app.applicationProfile.branch,
                cgpa: app.applicationProfile.cgpa,
                skills: app.applicationProfile.skills.join(', '),
            });
        });

        // Set headers to trigger download
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);

        // Write to response
        await workbook.xlsx.write(res);
        res.end();

    } else if (format === 'pdf') {
        const pdfDoc = new PDFDocument({ margin: 50 });
        const pdfFileName = `applicants-${job.title.replace(/\s+/g, '-')}.pdf`;

        // Set headers
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${pdfFileName}"`);

        // Pipe the PDF to the response
        pdfDoc.pipe(res);

        // Add content
        pdfDoc.fontSize(18).text(`Applicants for: ${job.title}`, { align: 'center' });
        pdfDoc.moveDown();

        applications.forEach(app => {
            pdfDoc.fontSize(12).text(`Name: ${app.applicationProfile.name}`, { continued: true });
            pdfDoc.fontSize(12).text(` (CGPA: ${app.applicationProfile.cgpa})`, { align: 'right' });
            pdfDoc.fontSize(10).text(`Email: ${app.applicationProfile.email}`);
            pdfDoc.fontSize(10).text(`Branch: ${app.applicationProfile.branch}`);
            pdfDoc.fontSize(10).text(`Skills: ${app.applicationProfile.skills.join(', ')}`);
            pdfDoc.moveDown();
        });

        // Finalize the PDF
        pdfDoc.end();
    } else {
        res.status(400);
        throw new Error('Invalid format specified. Use "excel" or "pdf".');
    }
});


export {
    getDashboardStats,
    getAllStudents,
    approveStudent,
    deleteStudent,
    getJobApplicants,
    downloadApplicantsData, // <-- Add the new function to exports
};