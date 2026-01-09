// src/components/Tasks/TaskCard.jsx
import React from 'react';
import { FaClock, FaUserFriends, FaFlag, FaCalendarAlt, FaUsers, FaUser } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';

const TaskCard = ({ task }) => {
  const { getMembersByIds, getTeamById, getMemberById } = useAppContext();

  // Add safety check at the beginning
  if (!task) {
    return (
      <div className="task-card p-4 border rounded-lg bg-gray-50 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    );
  }

  // Get assigned members
  const assignedMembers = getMembersByIds(task.assignedTo || []);
  
  // Check if task is assigned to a team
  const assignedTeam = task.teamId ? getTeamById(task.teamId) : null;
  
  // If assigned to a team, get all team members
  const teamMembers = assignedTeam ? getMembersByIds(assignedTeam.memberIds) : [];

  // Combine individual assignments and team assignments
  const allAssignees = [...assignedMembers, ...teamMembers];
  const uniqueAssignees = allAssignees.filter((member, index, self) =>
    index === self.findIndex(m => m.id === member.id)
  );

  // Destructure with default values
  const {
    title = '',
    description = '',
    dueDate = '',
    timeEstimate = '',
    priority = 'medium',
    status = 'pending',
    project = '',
  } = task;

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="task-card group p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow mb-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Side */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(status)}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
            <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(priority)}`}>
              <FaFlag className="inline mr-1" /> {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </span>
            {assignedTeam && (
              <span className="px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">
                <FaUsers className="inline mr-1" /> {assignedTeam.name}
              </span>
            )}
          </div>
          
          <h4 className="font-semibold text-lg mb-1 text-gray-800">{title}</h4>
          {description && (
            <p className="text-gray-600 text-sm mb-3">{description}</p>
          )}
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            {timeEstimate && (
              <div className="flex items-center">
                <FaClock className="mr-2" />
                {timeEstimate}
              </div>
            )}
            {dueDate && (
              <div className="flex items-center">
                <FaCalendarAlt className="mr-2" />
                {dueDate}
              </div>
            )}
            {project && (
              <div className="flex items-center">
                <FaUserFriends className="mr-2" />
                {project}
              </div>
            )}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Assignees */}
          <div className="flex items-center">
            {assignedTeam && (
              <div className="mr-3 px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                Team: {assignedTeam.name}
              </div>
            )}
            
            <div className="flex -space-x-2">
              {uniqueAssignees.slice(0, 5).map((member) => (
                <div 
                  key={member.id} 
                  className={`w-8 h-8 ${member.avatarColor} rounded-full border-2 border-white flex items-center justify-center text-white font-semibold text-sm`}
                  title={`${member.name} - ${member.role}`}
                >
                  {member.initials}
                </div>
              ))}
              
              {uniqueAssignees.length > 5 && (
                <div 
                  className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-gray-600 font-semibold text-sm"
                  title={`${uniqueAssignees.length - 5} more`}
                >
                  +{uniqueAssignees.length - 5}
                </div>
              )}
              
              {uniqueAssignees.length === 0 && (
                <div 
                  className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-gray-400 text-sm"
                  title="Unassigned"
                >
                  <FaUser />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;