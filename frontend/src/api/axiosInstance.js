import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5001', // Your backend URL
  withCredentials: true, // This is the crucial part
});

export default axiosInstance;