import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin, DollarSign, Users, Edit, XCircle, Eye } from 'lucide-react';

// Receive the new 'onEditJob' prop
const JobCard = ({ job, onCloseJob, onEditJob }) => { 
  const { _id, title, company, location, salaryRange, eligibility, status, applicationsCount = 45 } = job;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <span className={`text-xs font-semibold uppercase px-2 py-1 rounded-full ${status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
            {status}
          </span>
        </div>
        <div className="flex items-center gap-2">
            <Link to={`/admin/jobs/${_id}/applications`} className="text-sm bg-blue-500 text-white px-3 py-1.5 rounded-md hover:bg-blue-600 transition-colors flex items-center gap-1.5"><Eye size={16}/> View Applications</Link>
            {/* Add the onClick handler to the Edit button */}
            <button 
              onClick={onEditJob}
              className="text-sm bg-gray-200 text-gray-800 px-3 py-1.5 rounded-md hover:bg-gray-300 transition-colors flex items-center gap-1.5"
            >
              <Edit size={16}/> Edit
            </button>
            <button 
              onClick={() => onCloseJob(_id)} 
              className="text-sm bg-red-500 text-white px-3 py-1.5 rounded-md hover:bg-red-600 transition-colors flex items-center gap-1.5"
            >
              <XCircle size={16}/> Close Job
            </button>
        </div>
      </div>
      {/* ... rest of the component remains the same ... */}
       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Briefcase size={16} className="text-gray-400" />
          <span>{company}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-gray-400" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign size={16} className="text-gray-400" />
          <span>{salaryRange}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users size={16} className="text-gray-400" />
          <span>{applicationsCount} applications</span>
        </div>
      </div>
      <div>
        <p className="text-sm"><span className="font-semibold">Eligibility:</span> Min CGPA: {eligibility.minCGPA}</p>
        <p className="text-sm"><span className="font-semibold">Branches:</span> {eligibility.eligibleBranches.join(', ')}</p>
      </div>
    </div>
  );
};

export default JobCard;