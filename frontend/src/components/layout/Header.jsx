import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User as UserIcon, LayoutDashboard, Briefcase, Users, UserCircle as ProfileIcon } from 'lucide-react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  const baseLinkClasses = "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors";
  const activeLinkClasses = "bg-gray-100 text-gray-900";

  const studentLinks = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/profile', label: 'My Profile', icon: <ProfileIcon size={18} /> },
    { path: '/jobs', label: 'Browse Jobs', icon: <Briefcase size={18} /> },
    { path: '/applications', label: 'My Applications', icon: <Briefcase size={18} /> },
  ];

  const adminLinks = [
    { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { path: '/admin/students', label: 'Students', icon: <Users size={18} /> },
    { path: '/admin/jobs', label: 'Jobs', icon: <Briefcase size={18} /> },
  ];

  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Side: Logo */}
          <div className="flex items-center">
            <NavLink to="/" className="flex-shrink-0">
              <span className="text-xl font-bold text-blue-600">Placement System</span>
            </NavLink>
          </div>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex md:items-center md:space-x-4">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `${baseLinkClasses} ${isActive ? activeLinkClasses : ''}`}
                end // Use 'end' for the Dashboard link to prevent it from being active on all child routes
              >
                {link.icon}
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Right Side: User Menu */}
          {user && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-gray-500" />
                <span className="font-medium text-gray-700">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;