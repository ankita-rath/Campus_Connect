import React, { useState, useEffect } from 'react';
import studentService from '../../services/studentService';
import { useAuth } from '../../context/AuthContext';
import { Upload, UserCircle, Save } from 'lucide-react';

const StudentProfile = () => {
  const { user } = useAuth();
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    branch: '',
    year: '',
    cgpa: '',
    skills: '',
    projects: '',
    achievements: '',
    resume: '', // Will hold the URL for the resume
    photoUrl: '', // Will hold the URL for the photo
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const data = await studentService.getMyProfile();
        setProfileData({
          name: data.name,
          email: data.email,
          rollNumber: data.profile.rollNumber || '',
          branch: data.profile.branch || '',
          year: data.profile.year || '',
          cgpa: data.profile.cgpa || '',
          skills: (data.profile.skills || []).join(', '),
          projects: data.profile.projects || '',
          achievements: data.profile.achievements || '',
          resume: data.profile.resume || '',
          photoUrl: data.profile.photoUrl || '',
        });
      } catch (err) {
        setError('Failed to fetch profile data.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    try {
      const dataToUpdate = {
        ...profileData,
        skills: profileData.skills.split(',').map(skill => skill.trim()),
      };
      await studentService.updateMyProfile(dataToUpdate);
      setSuccess('Profile text details updated successfully!');
    } catch (err) {
      setError('Failed to update profile.');
    }
  };

  const handleFileChange = async (e, fileType) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append(fileType, file); // 'resume' or 'photo'

    setSuccess('');
    setError('');

    try {
      let response;
      if (fileType === 'resume') {
        response = await studentService.uploadResume(formData);
        setProfileData(prev => ({ ...prev, resume: response.resumeUrl }));
      } else {
        response = await studentService.uploadPhoto(formData);
        setProfileData(prev => ({ ...prev, photoUrl: response.photoUrl }));
      }
      setSuccess(response.message);
    } catch (err) {
      setError(err.response?.data?.message || 'File upload failed. Check file type and size.');
    }
  };


  if (loading) return <div>Loading profile...</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="mt-1 text-gray-600">Keep your profile updated to increase your chances of getting hired.</p>
      </div>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded-md">{error}</div>}
      {success && <div className="bg-green-100 text-green-700 p-3 rounded-md">{success}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Profile Picture & Resume */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Profile Picture</h2>
                {profileData.photoUrl ? (
                    <img src={`http://localhost:5001${profileData.photoUrl}`} alt="Profile" className="mx-auto h-32 w-32 rounded-full object-cover"/>
                ) : (
                    <UserCircle className="mx-auto h-32 w-32 text-gray-300" />
                )}
                <label htmlFor="photo-upload" className="cursor-pointer mt-4 w-full inline-block bg-gray-100 py-2 rounded-md text-sm font-semibold text-gray-700 hover:bg-gray-200">
                    Upload Photo
                </label>
                <input id="photo-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={(e) => handleFileChange(e, 'photo')} />
            </div>
             <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                <h3 className="font-semibold mb-4 text-gray-700">Resume</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    {profileData.resume ? (
                        <a href={`http://localhost:5001${profileData.resume}`} target="_blank" rel="noopener noreferrer" className="mt-2 text-sm text-blue-600 hover:underline break-words">View Uploaded Resume</a>
                    ) : (
                        <p className="mt-2 text-sm text-gray-500">No resume uploaded</p>
                    )}
                </div>
                <label htmlFor="resume-upload" className="cursor-pointer mt-4 w-full inline-block bg-gray-100 py-2 rounded-md text-sm font-semibold text-gray-700 hover:bg-gray-200">
                    Choose File
                </label>
                <input id="resume-upload" type="file" className="hidden" accept=".pdf" onChange={(e) => handleFileChange(e, 'resume')} />
            </div>
        </div>

        {/* Right Column: Information Forms */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Personal Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium">Full Name</label>
                        <input name="name" value={profileData.name} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium">Roll Number</label>
                        <input name="rollNumber" value={profileData.rollNumber} disabled className="mt-1 w-full p-2 border rounded-md bg-gray-200 cursor-not-allowed"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium">Email</label>
                        <input name="email" value={profileData.email} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50"/>
                    </div>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Academic Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="text-sm font-medium">Branch</label>
                        <input name="branch" value={profileData.branch} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium">Year</label>
                        <input name="year" type="number" value={profileData.year} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium">CGPA</label>
                        <input name="cgpa" type="number" step="0.01" value={profileData.cgpa} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50"/>
                    </div>
                </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Additional Information</h2>
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Skills (comma-separated)</label>
                        <textarea name="skills" value={profileData.skills} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50 h-20"></textarea>
                    </div>
                     <div>
                        <label className="text-sm font-medium">Projects</label>
                        <textarea name="projects" value={profileData.projects} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50 h-24"></textarea>
                    </div>
                     <div>
                        <label className="text-sm font-medium">Achievements</label>
                        <textarea name="achievements" value={profileData.achievements} onChange={handleChange} className="mt-1 w-full p-2 border rounded-md bg-gray-50 h-24"></textarea>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <div className="flex justify-end">
          <button type="submit" className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              <Save size={18}/> Save Profile
          </button>
      </div>
    </form>
  );
};

export default StudentProfile;