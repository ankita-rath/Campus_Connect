import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../../components/common/StatCard';
import adminService from '../../services/adminService';
import { Users, Briefcase, FileText, BarChart2, ArrowRight } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await adminService.getStats();
        setStats(data);
      } catch (err) {
        setError('Failed to fetch dashboard stats.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []); // The empty array ensures this effect runs only once when the component mounts

  if (loading) {
    return <div>Loading dashboard...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="mt-1 text-gray-600">
          Manage students, jobs, and monitor placement activities.
        </p>
      </div>

      {/* Stat Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={<Users className="text-white" size={24} />}
          title="Total Students"
          value={stats.totalStudents}
          color="bg-blue-500"
        />
        <StatCard
          icon={<Briefcase className="text-white" size={24} />}
          title="Active Jobs"
          value={stats.activeJobs}
          color="bg-green-500"
        />
        <StatCard
          icon={<FileText className="text-white" size={24} />}
          title="Applications"
          value={stats.applications}
          color="bg-purple-500"
        />
        <StatCard
          icon={<BarChart2 className="text-white" size={24} />}
          title="Placement Rate"
          value={stats.placementRate}
          color="bg-orange-500"
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activities</h2>
            {/* Activity items will be dynamically rendered here later */}
            <ul className="space-y-4">
                <li className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-full"><Users size={16} className="text-blue-600"/></div>
                    <p>New student registered: John Doe</p>
                </li>
                 <li className="flex items-center gap-3">
                    <div className="bg-green-100 p-2 rounded-full"><Briefcase size={16} className="text-green-600"/></div>
                    <p>New job posted by TechCorp</p>
                </li>
            </ul>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-xl shadow">
             <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
             <div className="space-y-4">
                <Link to="/admin/students" className="block w-full p-4 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                    <div className="flex items-center gap-4">
                        <Users className="text-blue-600" size={24}/>
                        <span className="font-semibold text-gray-800">View Students</span>
                        <ArrowRight className="ml-auto text-gray-400" size={20}/>
                    </div>
                </Link>
                <Link to="/admin/jobs" className="block w-full p-4 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                     <div className="flex items-center gap-4">
                        <Briefcase className="text-green-600" size={24}/>
                        <span className="font-semibold text-gray-800">Manage Jobs</span>
                        <ArrowRight className="ml-auto text-gray-400" size={20}/>
                    </div>
                </Link>
             </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;