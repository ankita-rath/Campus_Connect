import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import cookieParser from 'cookie-parser';
// Import route files
import authRoutes from './routes/authRoutes.js';
import jobRoutes from './routes/jobRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import testRoutes from './routes/testRoutes.js';
import path from 'path'; // <-- Add this import at the top
import { fileURLToPath } from 'url'; // <-- Add this import at the top

import uploadRoutes from './routes/uploadRoutes.js'; 
// Load environment variables from .env file
dotenv.config();

// Initialize the Express app
const app = express();
const __filename = fileURLToPath(import.meta.url); // <-- Add these two lines
const __dirname = path.dirname(__filename); 
// Connect to the MongoDB database
connectDB();

// Middleware to enable Cross-Origin Resource Sharing (CORS)
// This allows your frontend to make requests to this backend
// Middleware to enable Cross-Origin Resource Sharing (CORS)
app.use(cors({
  origin: 'http://localhost:5173', // Allow requests from our frontend origin
  credentials: true, // Allow cookies to be sent
}));

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Middleware to parse cookies from the request
app.use(cookieParser());

// --- API Routes ---
app.get('/', (req, res) => {
  res.send('API is running...');
});
     // <-- to get the directory name

app.use('/uploads', express.static(path.join(__dirname, '/uploads'))); 
// Mount the authentication routes under the '/api/auth' path
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);

app.use('/api/admin', adminRoutes);
app.use('/api/student', studentRoutes);
app.use('/test', testRoutes); // Temporary test route
app.use('/api/uploads', uploadRoutes);
// --- Error Handling Middleware ---
// These must be the last pieces of middleware loaded
app.use(notFound);
app.use(errorHandler);


// Define the port for the server to listen on
const PORT = process.env.PORT || 5001;

// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));