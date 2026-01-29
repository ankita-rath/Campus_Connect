import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler'; // <-- IMPORT THE HANDLER
import User from '../models/userModel.js';

// Middleware to protect routes for logged-in users
const protect = asyncHandler(async (req, res, next) => { // <-- WRAP THE FUNCTION
  let token;

  // Read the JWT from the 'jwt' cookie
  token = req.cookies.jwt;

  if (token) {
    try {
      // Verify the token using the secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find the user by the ID from the token's payload
      // Attach the user object to the request, excluding the password
      req.user = await User.findById(decoded.userId).select('-password');
      
      // Proceed to the next middleware or the actual route controller
      next(); 
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error('Not authorized, token failed');
    }
  } else {
    res.status(401);
    throw new Error('Not authorized, no token');
  }
});

// Middleware to restrict access to admins only
const admin = (req, res, next) => {
    // This middleware should be used AFTER the 'protect' middleware
    if (req.user && req.user.role === 'admin') {
        next(); // User is an admin, proceed
    } else {
        res.status(403); // 403 Forbidden
        throw new Error('Not authorized as an admin');
    }
};

export { protect, admin };