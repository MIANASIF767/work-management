
// src/components/Layout/Header.jsx
import React from 'react';
import { FaBell, FaUserCircle, FaPlus, FaSearch } from 'react-icons/fa';

const Header = () => {
  return (
    <header className="bg-white border-b px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Dashboard</h2>
          <p className="text-gray-500 text-sm">Welcome back, May Williams</p>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Search (mobile) */}
          <button className="md:hidden p-2 hover:bg-gray-100 rounded-full">
            <FaSearch />
          </button>

          {/* Add New Button */}
          <button className="btn-primary flex items-center">
            <FaPlus className="mr-2" />
            Add New
          </button>

          {/* Today Button */}
          <button className="btn-secondary">
            Today
          </button>

          {/* Notifications */}
          <div className="relative">
            <button className="p-2 hover:bg-gray-100 rounded-full relative">
              <FaBell className="text-xl text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>

          {/* User Profile */}
          <div className="flex items-center space-x-2 pl-4 border-l">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <FaUserCircle className="text-blue-600 text-xl" />
            </div>
            <div className="hidden md:block">
              <p className="font-medium text-sm">May Williams</p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;