import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Briefcase, User, FileText, Calendar } from 'lucide-react';

const StudentDashboard = () => {
    const { user } = useAuth();

    // Placeholder data - we will fetch this from the backend later
    const profileCompletion = 85;
    const recentApplications = [
        { title: 'Software Engineer', company: 'TechCorp', status: 'Interview Scheduled' },
        { title: 'Data Analyst', company: 'DataTech Solutions', status: 'Under Review' },
    ];

    const getStatusChip = (status) => {
        switch (status) {
            case 'Interview Scheduled': return 'bg-blue-100 text-blue-800';
            case 'Under Review': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-800">Student Dashboard</h1>
                <p className="mt-1 text-gray-600">Track your applications and manage your profile.</p>
            </div>

            {/* Profile Completion Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Profile Completion</h2>
                <p className="text-sm text-gray-500 mb-4">Complete your profile to increase your chances of getting hired.</p>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${profileCompletion}%` }}></div>
                </div>
                <div className="text-right text-sm font-medium text-blue-600 mt-2">{profileCompletion}% Complete</div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Applications */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Applications</h2>
                    <ul className="space-y-4">
                        {recentApplications.map((app, index) => (
                            <li key={index} className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold">{app.title}</p>
                                    <p className="text-sm text-gray-500">{app.company}</p>
                                </div>
                                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getStatusChip(app.status)}`}>
                                    {app.status}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Quick Actions */}
                <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Link to="/jobs" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                            <Briefcase className="text-blue-600 mb-2" size={28}/>
                            <span className="font-semibold text-sm">Browse Jobs</span>
                        </Link>
                         <Link to="/profile" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                            <User className="text-blue-600 mb-2" size={28}/>
                            <span className="font-semibold text-sm">Update Profile</span>
                        </Link>
                         <Link to="/applications" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                            <FileText className="text-blue-600 mb-2" size={28}/>
                            <span className="font-semibold text-sm">My Applications</span>
                        </Link>
                         <Link to="/schedule" className="flex flex-col items-center justify-center p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                            <Calendar className="text-blue-600 mb-2" size={28}/>
                            <span className="font-semibold text-sm">View Schedule</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;