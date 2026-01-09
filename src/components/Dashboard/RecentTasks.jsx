// src/components/Dashboard/RecentTasks.jsx
import React from 'react';
import { FaCheckCircle, FaClock, FaPlayCircle } from 'react-icons/fa';
import Card from '../UI/Card';
import Button from '../UI/Button';

const RecentTasks = () => {
  const tasks = [
    { 
      id: 1, 
      title: 'Analyze last week results', 
      project: 'Marketing', 
      time: '0:30m', 
      status: 'completed',
      priority: 'medium'
    },
    { 
      id: 2, 
      title: 'Discuss website languages', 
      project: 'Website Translation', 
      time: '10:00-10:45', 
      status: 'upcoming',
      priority: 'high'
    },
    { 
      id: 3, 
      title: 'Customer segmentation analysis', 
      project: 'Marketing', 
      time: '3:00m', 
      status: 'in-progress',
      priority: 'high'
    },
    { 
      id: 4, 
      title: 'Content marketing plan', 
      project: 'Blog Post Writing', 
      time: '12:30-14:00', 
      status: 'pending',
      priority: 'medium'
    },
    { 
      id: 5, 
      title: 'Choose design drafts', 
      project: 'Website Development', 
      time: '1:00m', 
      status: 'pending',
      priority: 'low'
    },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed': return <FaCheckCircle className="text-green-500" />;
      case 'in-progress': return <FaPlayCircle className="text-yellow-500" />;
      default: return <FaClock className="text-blue-500" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card 
      title="Recent Tasks"
      action={<Button variant="primary">View All</Button>}
    >
      <div className="space-y-3">
        {tasks.map((task) => (
          <div 
            key={task.id} 
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                {getStatusIcon(task.status)}
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{task.title}</h4>
                <p className="text-sm text-gray-500">{task.project}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(task.priority)}`}>
                {task.priority}
              </span>
              <span className="text-sm font-medium text-gray-700">{task.time}</span>
              <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-opacity">
                ⋮
              </button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentTasks;