import React, { useState, useEffect } from 'react';
import jobService from '../../services/jobService';
import StudentJobCard from '../../components/specific/StudentJobCard.jsx'; // This import will now work
import { Search } from 'lucide-react';

const BrowseJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const data = await jobService.getAllJobs();
        setJobs(data);
      } catch (err) {
        setError('Failed to fetch jobs.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div>Loading jobs...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Browse Job Opportunities</h1>
        <p className="mt-1 text-gray-600">Find your next career move from our list of active job openings.</p>
      </div>

      <div className="relative">
        <input
          type="text"
          placeholder="Search by title, company, or location..."
          className="w-full p-3 pl-10 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
      </div>

      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => <StudentJobCard key={job._id} job={job} />)
        ) : (
          <div className="text-center py-10 bg-white rounded-lg shadow-sm">
            <p className="text-gray-500">No matching jobs found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseJobs;