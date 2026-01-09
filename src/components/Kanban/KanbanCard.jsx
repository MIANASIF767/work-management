// src/components/Kanban/KanbanCard.jsx
import React from 'react';
import { FaFlag, FaUserCircle, FaTrash, FaEdit } from 'react-icons/fa';

const KanbanCard = ({ task, onDelete }) => {
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getPriorityBg = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100';
      case 'medium': return 'bg-yellow-100';
      case 'low': return 'bg-green-100';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow cursor-move group">
      {/* Task Header */}
      <div className="flex justify-between items-start mb-2">
        <h4 className="font-medium flex-1">{task.title}</h4>
        <div className="flex items-center space-x-1">
          <FaFlag className={`${getPriorityColor(task.priority)}`} />
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-600 transition-opacity"
          >
            <FaTrash className="text-sm" />
          </button>
        </div>
      </div>

      {/* Task Description */}
      {task.description && (
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
      )}

      {/* Project Info */}
      {task.project && (
        <div className="text-xs text-gray-500 mb-2">
          Project: <span className="font-medium">{task.project}</span>
        </div>
      )}

      {/* Task Footer */}
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          {task.assignee && (
            <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-semibold">
              {task.assignee}
            </div>
          )}
        </div>
        <div className="flex items-center space-x-2">
          {task.dueDate && (
            <span className="text-xs text-gray-500">{task.dueDate}</span>
          )}
          <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityBg(task.priority)} ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
        </div>
      </div>
    </div>
  );
};

export default KanbanCard;