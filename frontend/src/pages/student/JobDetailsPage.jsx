import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import jobService from '../../services/jobService';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, MapPin, DollarSign, CheckCircle, XCircle, Send } from 'lucide-react';

const JobDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applyStatus, setApplyStatus] = useState({ message: '', type: '' });
  const [commentText, setCommentText] = useState(''); // <-- State for new comment input

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const data = await jobService.getJobById(id);
      setJob(data);
    } catch (err) {
      setError('Failed to fetch job details.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const handleApply = async () => {
    setApplyStatus({ message: '', type: '' });
    try {
        const response = await jobService.applyToJob(id);
        setApplyStatus({ message: response.message, type: 'success' });
    } catch (err) {
        setApplyStatus({ message: err.response?.data?.message || 'Failed to apply.', type: 'error' });
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return; // Don't post empty comments

    try {
        const newComment = await jobService.addComment(id, commentText);
        // Add the new comment to the job's comments array for instant UI update
        setJob(prevJob => ({
            ...prevJob,
            comments: [...prevJob.comments, newComment]
        }));
        setCommentText(''); // Clear the input field
    } catch (err) {
        alert('Failed to post comment.');
        console.error(err);
    }
  };


  if (loading) return <div>Loading job details...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!job) return <div>Job not found.</div>;

  return (
    <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-xl shadow-md">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b pb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">{job.title}</h1>
                    <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-md text-gray-500 mt-2">
                        <span className="flex items-center gap-1.5"><Briefcase size={16} /> {job.company}</span>
                        <span className="flex items-center gap-1.5"><MapPin size={16} /> {job.location}</span>
                        {job.salaryRange && <span className="flex items-center gap-1.5"><DollarSign size={16} /> {job.salaryRange}</span>}
                    </div>
                </div>
                <div className="flex-shrink-0">
                    <button onClick={handleApply} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors w-full md:w-auto">
                        Apply Now
                    </button>
                </div>
            </div>
            
            {/* Application Status Message */}
            {applyStatus.message && (
                <div className={`mt-4 p-3 rounded-md text-sm font-medium flex items-center gap-2 ${applyStatus.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700'}`}>
                    {applyStatus.type === 'success' ? <CheckCircle size={18}/> : <XCircle size={18}/>}
                    {applyStatus.message}
                </div>
            )}

            {/* Job Description & Eligibility */}
            <div className="mt-6 space-y-6">
                <div>
                    <h2 className="text-xl font-semibold text-gray-700 mb-2">Job Description</h2>
                    <p className="text-gray-600 whitespace-pre-wrap">{job.description}</p>
                </div>
                <div>
                    <h2 className="text-xl font-semibold text-gray-700 mb-2">Eligibility</h2>
                    <ul className="list-disc list-inside text-gray-600 space-y-1">
                        <li>Minimum CGPA: {job.eligibility.minCGPA}</li>
                        <li>Eligible Branches: {job.eligibility.eligibleBranches.join(', ')}</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* Discussion Forum Section */}
        <div className="bg-white p-8 rounded-xl shadow-md mt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Discussion Forum</h2>
            <div className="space-y-4">
                {/* New Comment Form */}
                <form onSubmit={handleCommentSubmit} className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex-shrink-0"></div>
                    <div className="w-full">
                        <textarea 
                            placeholder="Ask a question or leave a comment..." 
                            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                        />
                        <button type="submit" className="mt-2 bg-blue-600 text-white px-4 py-1.5 rounded-md font-semibold text-sm hover:bg-blue-700 flex items-center gap-2">
                            <Send size={14}/> Post Comment
                        </button>
                    </div>
                </form>

                {/* Existing Comments */}
                {job.comments.map(comment => (
                    <div key={comment._id} className="flex items-start gap-3 pt-4 border-t">
                        <div className="w-10 h-10 bg-blue-100 text-blue-600 font-bold rounded-full flex items-center justify-center flex-shrink-0">
                            {comment.name.charAt(0)}
                        </div>
                        <div className="w-full">
                            <div className="flex items-center gap-2">
                                <p className="font-semibold text-gray-800">{comment.name}</p>
                                {comment.user.role === 'admin' && <span className="text-xs font-semibold uppercase text-white bg-blue-500 px-2 py-0.5 rounded-full">Admin</span>}
                            </div>
                            <p className="text-gray-600">{comment.text}</p>
                        </div>
                    </div>
                ))}
                {job.comments.length === 0 && <p className="text-center text-gray-500 py-4">No comments yet. Be the first to ask a question!</p>}
            </div>
        </div>
    </div>
  );
};

export default JobDetailsPage;