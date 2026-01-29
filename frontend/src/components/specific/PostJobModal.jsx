import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

// The modal now accepts an 'existingJob' prop
const PostJobModal = ({ isOpen, onClose, onJobPosted, existingJob }) => {
  const [jobDetails, setJobDetails] = useState({
    title: '',
    company: '',
    location: '',
    salaryRange: '',
    description: '',
    minCGPA: '',
    eligibleBranches: '',
  });

  // This effect runs when the modal opens or when the job to edit changes
  useEffect(() => {
    if (existingJob) {
      // If we are editing, pre-fill the form with existing job data
      setJobDetails({
        title: existingJob.title || '',
        company: existingJob.company || '',
        location: existingJob.location || '',
        salaryRange: existingJob.salaryRange || '',
        description: existingJob.description || '',
        minCGPA: existingJob.eligibility?.minCGPA || '',
        eligibleBranches: existingJob.eligibility?.eligibleBranches.join(', ') || '',
      });
    } else {
      // If we are creating a new job, ensure the form is empty
      setJobDetails({
        title: '', company: '', location: '', salaryRange: '',
        description: '', minCGPA: '', eligibleBranches: '',
      });
    }
  }, [existingJob, isOpen]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setJobDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalJobDetails = {
        ...jobDetails,
        eligibility: {
            minCGPA: parseFloat(jobDetails.minCGPA),
            eligibleBranches: jobDetails.eligibleBranches.split(',').map(branch => branch.trim()),
        }
    };
    // The onJobPosted function will now handle both create and update
    onJobPosted(finalJobDetails, existingJob?._id);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          {/* Change title based on whether we are editing or creating */}
          <h2 className="text-2xl font-bold text-gray-800">
            {existingJob ? 'Edit Job' : 'Post New Job'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800">
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* ... form inputs remain the same ... */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="title" value={jobDetails.title} onChange={handleChange} placeholder="Job Title" required className="p-2 border rounded-md" />
            <input name="company" value={jobDetails.company} onChange={handleChange} placeholder="Company" required className="p-2 border rounded-md" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="location" value={jobDetails.location} onChange={handleChange} placeholder="Location" required className="p-2 border rounded-md" />
            <input name="salaryRange" value={jobDetails.salaryRange} onChange={handleChange} placeholder="Salary Range" className="p-2 border rounded-md" />
          </div>
          <textarea name="description" value={jobDetails.description} onChange={handleChange} placeholder="Job Description..." required className="p-2 border rounded-md w-full h-24"></textarea>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="minCGPA" value={jobDetails.minCGPA} onChange={handleChange} placeholder="Minimum CGPA" type="number" step="0.1" className="p-2 border rounded-md" />
            <input name="eligibleBranches" value={jobDetails.eligibleBranches} onChange={handleChange} placeholder="Eligible Branches (comma-separated)" required className="p-2 border rounded-md" />
          </div>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              {existingJob ? 'Save Changes' : 'Post Job'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJobModal;