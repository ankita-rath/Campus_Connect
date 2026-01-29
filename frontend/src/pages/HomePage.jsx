import React from 'react';
import { useAuth } from '../context/AuthContext';
import AdminDashboard from './admin/AdminDashboard';
import StudentDashboard from './student/StudentDashboard';

const HomePage = () => {
    const { user, loading } = useAuth();

    // While the user's auth status is being checked, show a loading indicator
    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <div>Loading...</div>
            </div>
        );
    }

    // Based on the user's role, render the appropriate dashboard
    if (user?.role === 'admin') {
        return <AdminDashboard />;
    }

    if (user?.role === 'student') {
        return <StudentDashboard />;
    }

    // Fallback in case user has no role (should not happen in normal flow)
    return <div>Invalid user role. Please contact support.</div>;
};

export default HomePage;