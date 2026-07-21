import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DarkModeToggle from './DarkModeToggle';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
      <Link to="/" className="font-semibold text-lg text-gray-900 dark:text-white">
        Task Manager
      </Link>
      <div className="flex items-center gap-4">
        <DarkModeToggle />
        {user ? (
          <>
            <span className="text-sm text-gray-600 dark:text-gray-300">{user.name}</span>
            <button
              onClick={handleLogout}
              className="text-sm px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600"
            >
              Chiqish
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm text-gray-700 dark:text-gray-200">
              Kirish
            </Link>
            <Link
              to="/register"
              className="text-sm px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600"
            >
              Ro'yxatdan o'tish
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
