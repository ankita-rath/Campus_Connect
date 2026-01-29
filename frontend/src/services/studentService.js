import axiosInstance from '../api/axiosInstance';

const API_URL = '/api/student';

// Get the logged-in student's profile data
const getMyProfile = async () => {
  const response = await axiosInstance.get(`${API_URL}/profile`);
  return response.data;
};

// Update the logged-in student's profile data
const updateMyProfile = async (profileData) => {
  const response = await axiosInstance.put(`${API_URL}/profile`, profileData);
  return response.data;
};

// Get all applications for the logged-in student
const getMyApplications = async () => {
  const response = await axiosInstance.get(`${API_URL}/applications`);
  return response.data;
};


// Upload a resume file
const uploadResume = async (formData) => {
  const response = await axiosInstance.post('/api/uploads/resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// Upload a profile photo file
const uploadPhoto = async (formData) => {
  const response = await axiosInstance.post('/api/uploads/photo', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// ... update the export at the bottom

const studentService = {
  getMyProfile,
  updateMyProfile,
  getMyApplications,
  uploadResume,
  uploadPhoto, // <-- Add the new function
};

export default studentService;