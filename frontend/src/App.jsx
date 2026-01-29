import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout and Route Components
import AppLayout from './components/layout/AppLayout';
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';

// Page Components
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import ManageStudents from './pages/admin/ManageStudents';
import ManageJobs from './pages/admin/ManageJobs';
import ViewApplicantsPage from './pages/admin/ViewApplicantsPage';
import StudentProfile from './pages/student/StudentProfile';
import BrowseJobs from './pages/student/BrowseJobs';
import JobDetailsPage from './pages/student/JobDetailsPage';
import MyApplications from './pages/student/MyApplications'; // <-- IMPORT THE NEW PAGE

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Private Routes */}
        <Route element={<PrivateRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/jobs" element={<BrowseJobs />} />
            <Route path="/jobs/:id" element={<JobDetailsPage />} />
            <Route path="/applications" element={<MyApplications />} /> {/* <-- ADD THE ROUTE HERE */}

            {/* Admin-Only Routes */}
            <Route path="" element={<AdminRoute />}>
              <Route path="/admin/students" element={<ManageStudents />} />
              <Route path="/admin/jobs" element={<ManageJobs />} />
              <Route path="/admin/jobs/:id/applications" element={<ViewApplicantsPage />} />
            </Route>
          </Route>
        </Route>

      </Routes>
    </Router>
  );
}

export default App;