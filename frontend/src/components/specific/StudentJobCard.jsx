import React from 'react';
import { Link } from 'react-router-dom'; // <-- Import Link
import { Briefcase, MapPin, DollarSign, Eye } from 'lucide-react';

const StudentJobCard = ({ job }) => {
  const { _id, title, company, location, salaryRange, description } = job;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
            <span className="flex items-center gap-1.5"><Briefcase size={14} /> {company}</span>
            <span className="flex items-center gap-1.5"><MapPin size={14} /> {location}</span>
            {salaryRange && <span className="flex items-center gap-1.5"><DollarSign size={14} /> {salaryRange}</span>}
          </div>
        </div>
        <div className="flex-shrink-0">
          {/* Link the button to the details page */}
          <Link to={`/jobs/${_id}`} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2">
            View Details <Eye size={18} />
          </Link>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-sm text-gray-600 line-clamp-2">
          {description}
        </p>
      </div>
    </div>
  );
};

export default StudentJobCard;