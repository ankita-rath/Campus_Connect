import React, { useState, useEffect } from 'react';
import jobService from '../../services/jobService';
import JobCard from '../../components/specific/JobCard';
import PostJobModal from '../../components/specific/PostJobModal';
import { PlusCircle } from 'lucide-react';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [jobToEdit, setJobToEdit] = useState(null); // <-- State for the job being edited

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const data = await jobService.getAllJobs();
      setJobs(data);
    } catch (err) {
      setError('Failed to fetch jobs.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleOpenCreateModal = () => {
    setJobToEdit(null); // Ensure no job is being edited
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (job) => {
    setJobToEdit(job); // Set the job to edit
    setIsModalOpen(true);
  };

  const handleJobPosted = async (jobData, jobId) => {
    try {
      if (jobId) {
        // This is an update
        const updatedJob = await jobService.updateJob(jobId, jobData);
        setJobs(jobs.map(j => j._id === jobId ? updatedJob : j));
      } else {
        // This is a new job
        const newJob = await jobService.createJob(jobData);
        setJobs([newJob, ...jobs]);
      }
      setIsModalOpen(false);
    } catch (err) {
      alert('Failed to save job.');
    }
  };

  const handleCloseJob = async (jobId) => {
    if (window.confirm('Are you sure you want to close this job posting?')) {
      try {
        await jobService.updateJob(jobId, { status: 'closed' });
        setJobs(jobs.filter(job => job._id !== jobId));
      } catch (err) {
        alert('Failed to close job.');
      }
    }
  };

  if (loading) return <div>Loading jobs...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <>
      <PostJobModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onJobPosted={handleJobPosted}
        existingJob={jobToEdit} // <-- Pass the job to edit to the modal
      />
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Job Management</h1>
            <p className="mt-1 text-gray-600">Manage job postings and applications.</p>
          </div>
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <PlusCircle size={20} />
            Post New Job
          </button>
        </div>

        <div className="space-y-4">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <JobCard 
                key={job._id} 
                job={job} 
                onCloseJob={handleCloseJob}
                onEditJob={() => handleOpenEditModal(job)} // <-- Pass the edit handler
              />
            ))
          ) : (
            <p>No active jobs found.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default ManageJobs;