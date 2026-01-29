import axiosInstance from '../api/axiosInstance';

const API_URL = '/api/auth'; // Base URL is now in the instance

const register = async (userData) => {
  const response = await axiosInstance.post(`${API_URL}/register`, userData);
  return response.data;
};
const login = async (userData) => {
  const response = await axiosInstance.post(`${API_URL}/login`, userData);
  return response.data;
};
const logout = async () => {
  const response = await axiosInstance.post(`${API_URL}/logout`);
  return response.data;
};
const authService = { register, login, logout };
export default authService;