import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
        Xush kelibsiz, {user?.name}!
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Vazifalaringizni boshqarish uchun "Vazifalar" bo'limiga o'ting.
      </p>
      <a
        href="/tasks"
        className="inline-block px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
      >
        Vazifalarga o'tish
      </a>
    </div>
  );
};

export default Dashboard;
