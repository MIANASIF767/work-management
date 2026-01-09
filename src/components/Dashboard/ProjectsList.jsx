// src/components/Dashboard/ProjectsList.jsx
import React from 'react';
import { FaPlus, FaUserFriends } from 'react-icons/fa';
import Card from '../UI/Card';

const ProjectsList = () => {
  const projects = [
    { name: 'Blog Post Writing', progress: 75, members: 3, color: 'bg-blue-500' },
    { name: 'Employee Training', progress: 30, members: 5, color: 'bg-purple-500' },
    { name: 'Video Recording', progress: 90, members: 2, color: 'bg-green-500' },
    { name: 'New Website', progress: 45, members: 8, color: 'bg-yellow-500' },
    { name: 'Website Development', progress: 60, members: 6, color: 'bg-red-500' },
    { name: 'Mobile App', progress: 20, members: 4, color: 'bg-pink-500' },
  ];

  return (
    <Card title="Active Projects">
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="p-3 hover:bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full ${project.color} mr-3`}></div>
                <h4 className="font-medium">{project.name}</h4>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <FaUserFriends className="mr-1" />
                {project.members}
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium">{project.progress}%</span>
            </div>
          </div>
        ))}
        
        <button className="w-full p-3 text-center text-blue-600 hover:bg-blue-50 rounded-lg border border-dashed border-blue-200 flex items-center justify-center">
          <FaPlus className="mr-2" />
          Add New Project
        </button>
      </div>
    </Card>
  );
};

export default ProjectsList;