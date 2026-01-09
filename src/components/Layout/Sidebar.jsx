// src/components/Layout/Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaTasks, FaCalendarAlt, FaProjectDiagram, 
  FaComments, FaStickyNote, FaTrello,
  FaHome, FaChartLine, FaUsers,
  FaChevronLeft, FaChevronRight, FaUserFriends
} from 'react-icons/fa';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  
  const menuItems = [
    { icon: <FaHome />, label: 'Dashboard', path: '/' },
    { icon: <FaTasks />, label: 'Tasks', path: '/tasks' },
    { icon: <FaTrello />, label: 'Kanban', path: '/kanban' },
    { icon: <FaProjectDiagram />, label: 'Projects', path: '/projects' },
    { icon: <FaUserFriends />, label: 'Teams', path: '/teams' }, // Updated to link to teams page
    { icon: <FaCalendarAlt />, label: 'Calendar', path: '/calendar' },
    { icon: <FaComments />, label: 'Chat', path: '/chat' },
    { icon: <FaStickyNote />, label: 'Notes', path: '/notes' },
  ];

  // Remove teams from sidebar since we'll have a dedicated page
  const quickAccessTeams = [
    { name: 'Marketing', color: 'bg-purple-500', members: 5 },
    { name: 'Design', color: 'bg-pink-500', members: 4 },
    { name: 'Development', color: 'bg-blue-500', members: 8 },
  ];

  const projects = [
    'Blog Post Writing',
    'Employee Training',
    'Video Recording',
    'New Website',
    'Website Development',
    'Website Translation',
    'Mobile App',
    'Chat Integration',
  ];

  return (
    <div className={`bg-white border-r h-screen fixed top-0 left-0 z-40 transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-4 h-full flex flex-col">
        {/* Logo */}
        <div className="flex items-center justify-between mb-8">
          {isOpen ? (
            <h1 className="text-2xl font-bold text-blue-600">WorkFlow Pro</h1>
          ) : (
            <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
          )}
          <button 
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="input-field pl-10"
            />
            <div className="absolute left-3 top-2.5 text-gray-400">
              🔍
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center p-3 rounded-lg transition-colors ${
                location.pathname === item.path 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {isOpen && <span className="ml-3 font-medium">{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Quick Access Teams */}
        {isOpen && (
          <div className="mt-6">
            <h3 className="font-semibold text-gray-500 text-sm mb-3">QUICK ACCESS</h3>
            <div className="space-y-2">
              {quickAccessTeams.map((team) => (
                <Link
                  key={team.name}
                  to={`/teams?team=${team.name.toLowerCase()}`}
                  className="flex items-center p-2 rounded-lg hover:bg-gray-50 w-full text-left"
                >
                  <span className={`w-6 h-6 rounded-full ${team.color} mr-3 flex items-center justify-center text-white text-xs`}>
                    {team.members}
                  </span>
                  <span className="font-medium">{team.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Projects Section */}
        {isOpen && (
          <div className="mt-6 pt-6 border-t">
            <h3 className="font-semibold text-gray-500 text-sm mb-3">PROJECTS</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {projects.map((project) => (
                <div key={project} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mr-3"></div>
                    <span className="text-sm truncate">{project}</span>
                  </div>
                  <span className="text-xs text-gray-500">+</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;