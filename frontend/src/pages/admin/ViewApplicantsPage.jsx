import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import adminService from '../../services/adminService';
import DownloadModal from '../../components/specific/DownloadModal'; // <-- Import the modal
import { Download } from 'lucide-react';

const ViewApplicantsPage = () => {
  const { id } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false); // <-- State for modal

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        setLoading(true);
        const data = await adminService.getJobApplicants(id);
        setApplicants(data);
      } catch (err) {
        setError('Failed to fetch applicants.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [id]);

  // This function is called when a format is selected in the modal
  const handleDownload = (format) => {
    // We construct the URL and open it. The browser will handle the download
    // because of the Content-Disposition header set by the backend.
    const downloadUrl = `http://localhost:5001/api/admin/jobs/${id}/download?format=${format}`;
    window.open(downloadUrl, '_blank');
    setIsModalOpen(false); // Close the modal
  };

  if (loading) return <div>Loading applicants...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <>
      <DownloadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onDownload={handleDownload}
      />
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Job Applicants</h1>
            <p className="mt-1 text-gray-600">
              Showing all students who applied for this position.
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)} // <-- Open the modal
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors"
          >
            <Download size={20} />
            Download Data
          </button>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3">Name</th>
                  <th scope="col" className="px-6 py-3">Email</th>
                  <th scope="col" className="px-6 py-3">Branch</th>
                  <th scope="col" className="px-6 py-3">CGPA</th>
                  <th scope="col" className="px-6 py-3">Skills</th>
                </tr>
              </thead>
              <tbody>
                {applicants.length > 0 ? (
                  applicants.map((app) => (
                    <tr key={app._id} className="bg-white border-b hover:bg-gray-50">
                      <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        {app.applicationProfile.name}
                      </th>
                      <td className="px-6 py-4">{app.applicationProfile.email}</td>
                      <td className="px-6 py-4">{app.applicationProfile.branch}</td>
                      <td className="px-6 py-4">{app.applicationProfile.cgpa}</td>
                      <td className="px-6 py-4">{app.applicationProfile.skills.join(', ')}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-4 text-center">No applicants found for this job yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ViewApplicantsPage;