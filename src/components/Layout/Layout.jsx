// src/components/Layout/Layout.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSignOutAlt, FaBell, FaUserCircle, FaCog, FaChartLine } from 'react-icons/fa';
import { useNotification } from '../../context/NotificationContext';
import NotificationCenter from '../Notification/NotificationCenter';

const Layout = ({ children, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const navigate = useNavigate();
  
  const user = JSON.parse(localStorage.getItem('user')) || { 
    name: 'John Doe', 
    email: 'john@example.com',
    role: 'Senior Designer',
    phone: '+1 234 567 8900'
  };

  const { 
    notifications, 
    markAllAsRead, 
    clearAllNotifications, 
    deleteNotification 
  } = useNotification();

  const menuItems = [
    { label: 'Dashboard', path: '/dashboard', icon: '📊' },
    { label: 'Tasks', path: '/tasks', icon: '✅' },
    { label: 'Projects', path: '/projects', icon: '📁' },
    { label: 'Calendar', path: '/calendar', icon: '📅' },
    { label: 'Teams', path: '/teams', icon: '👥' },
    { label: 'Kanban', path: '/kanban', icon: '📋' },
    { label: 'Chat', path: '/chat', icon: '💬' },
    { label: 'Notes', path: '/notes', icon: '📝' },
  ];

  const handleSidebarItemClick = (path) => {
    navigate(path);
  };

  const handleAnalytics = () => {
    // Show analytics modal or update dashboard view
    alert('Analytics: Would show charts and insights here. This will be integrated with backend data.');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                  WM
                </div>
                <h1 className="text-xl font-bold text-gray-800">WorkManager</h1>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? '◀' : '▶'}
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSidebarItemClick(item.path)}
                className={`w-full flex items-center p-3 rounded-lg hover:bg-gray-100 transition-colors ${
                  window.location.pathname === item.path ? 'bg-blue-50 text-blue-600' : 'text-gray-700'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {sidebarOpen && (
                  <span className="ml-3 font-medium">{item.label}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {sidebarOpen && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500">{user.role}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                {menuItems.find(item => item.path === window.location.pathname)?.label || 'Dashboard'}
              </h2>
              <p className="text-sm text-gray-500">Manage your work efficiently</p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Notification Center */}
              <div className="relative">
                <button
                  onClick={() => setShowNotificationCenter(!showNotificationCenter)}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors relative"
                >
                  <FaBell className="text-xl" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                      {notifications.filter(n => !n.read).length > 9 ? '9+' : notifications.filter(n => !n.read).length}
                    </span>
                  )}
                </button>
                
                {showNotificationCenter && (
                  <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-gray-200 z-50">
                    <NotificationCenter
                      notifications={notifications}
                      onClearAll={clearAllNotifications}
                      onMarkAsRead={markAllAsRead}
                      onDelete={deleteNotification}
                    />
                  </div>
                )}
              </div>
              
              {/* Analytics Button */}
              <button
                onClick={handleAnalytics}
                className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
              >
                <FaChartLine className="text-xl" />
              </button>

              {/* Search Bar */}
              <div className="relative hidden md:block">
                <input
                  type="text"
                  placeholder="Search tasks, projects, or members..."
                  className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    {user.name.charAt(0)}
                  </div>
                  {sidebarOpen && (
                    <div className="text-left hidden lg:block">
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.role}</p>
                    </div>
                  )}
                  <FaUserCircle className="text-gray-400" />
                </button>
                
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 z-50 py-2">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="font-medium text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-500 truncate">{user.email}</p>
                    </div>
                    <div className="py-2">
                      <button
                        onClick={() => {
                          navigate('/profile');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                      >
                        <FaUserCircle className="mr-3 text-gray-500" />
                        My Profile
                      </button>
                      <button
                        onClick={() => {
                          navigate('/settings');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors flex items-center"
                      >
                        <FaCog className="mr-3 text-gray-500" />
                        Settings
                      </button>
                    </div>
                    <div className="border-t border-gray-100 pt-2">
                      <button
                        onClick={onLogout}
                        className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 flex items-center transition-colors"
                      >
                        <FaSignOutAlt className="mr-3" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          {children}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed bottom-4 right-4 w-12 h-12 bg-blue-500 text-white rounded-full shadow-lg flex items-center justify-center text-xl z-40"
        >
          {sidebarOpen ? '✕' : '☰'}
        </button>
      </main>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Close notification center when clicking outside */}
      {showNotificationCenter && (
        <div 
          className="fixed inset-0 z-20"
          onClick={() => setShowNotificationCenter(false)}
        />
      )}
    </div>
  );
};

export default Layout;