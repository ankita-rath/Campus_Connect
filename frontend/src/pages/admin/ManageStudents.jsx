import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await adminService.getAllStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to fetch students.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleApprove = async (id) => {
    try {
      await adminService.approveStudent(id);
      // Update the student's status locally for instant UI feedback
      setStudents(students.map(s => s._id === id ? { ...s, status: 'approved' } : s));
    } catch (err) {
      alert('Failed to approve student.');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to reject and delete this student registration?')) {
        try {
            await adminService.deleteStudent(id);
            // Remove the student from the list locally for instant UI feedback
            setStudents(students.filter(s => s._id !== id));
        } catch (err) {
            alert('Failed to reject student.');
        }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved':
        return <span className="bg-green-100 text-green-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">Approved</span>;
      case 'pending':
        return <span className="bg-yellow-100 text-yellow-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">Pending</span>;
      case 'rejected':
         return <span className="bg-red-100 text-red-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">Rejected</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">{status}</span>;
    }
  };

  if (loading) return <div>Loading students...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Student Management</h1>
        <p className="mt-1 text-gray-600">Manage student registrations and profiles.</p>
      </div>

      <div className="bg-white p-4 rounded-xl shadow">
        <ul className="divide-y divide-gray-200">
          {students.map((student) => (
            <li key={student._id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4 space-y-3 md:space-y-0">
              <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-blue-100 text-blue-600 font-bold rounded-full flex items-center justify-center">
                    {student.name.charAt(0)}
                 </div>
                 <div>
                    <p className="font-semibold text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.email} &bull; {student.profile.rollNumber}</p>
                 </div>
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                {getStatusBadge(student.status)}
                {student.status === 'pending' && (
                  <>
                    <button onClick={() => handleApprove(student._id)} className="flex items-center gap-1 text-sm bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 transition-colors">
                        <CheckCircle size={16} /> Approve
                    </button>
                    <button onClick={() => handleReject(student._id)} className="flex items-center gap-1 text-sm bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 transition-colors">
                        <XCircle size={16} /> Reject
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ManageStudents;