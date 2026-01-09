// src/components/Teams/TeamCard.jsx
import React from 'react';
import { FaUsers, FaProjectDiagram, FaTasks, FaStar, FaUser, FaEllipsisH } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';

const TeamCard = ({ team, isSelected, onSelect }) => {
  const { getTeamMembers, getMembersByIds } = useAppContext();
  
  // Get team members
  const teamMembers = getTeamMembers(team.id);
  
  // Get member count
  const memberCount = team.memberIds?.length || 0;
  
  // Get first few members for display
  const displayMembers = teamMembers.slice(0, 3);

  return (
    <div
      onClick={onSelect}
      className={`task-card cursor-pointer transition-all hover:shadow-md p-4 border border-gray-200 rounded-lg bg-white ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      }`}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center">
          <div className={`w-10 h-10 ${team.color} rounded-lg flex items-center justify-center text-white font-bold mr-3`}>
            {team.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-lg">{team.name}</h3>
            <p className="text-gray-600 text-sm truncate">{team.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {team.isFavorite && (
            <FaStar className="text-yellow-500" />
          )}
          <button className="p-1 text-gray-400 hover:text-gray-600">
            <FaEllipsisH />
          </button>
        </div>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="flex items-center justify-center text-gray-600 mb-1">
            <FaUsers className="mr-1" />
          </div>
          <div className="font-bold">{memberCount}</div>
          <div className="text-xs text-gray-500">Members</div>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="flex items-center justify-center text-gray-600 mb-1">
            <FaProjectDiagram className="mr-1" />
          </div>
          <div className="font-bold">{team.projectIds?.length || 0}</div>
          <div className="text-xs text-gray-500">Projects</div>
        </div>
        <div className="text-center p-2 bg-gray-50 rounded">
          <div className="flex items-center justify-center text-gray-600 mb-1">
            <FaTasks className="mr-1" />
          </div>
          <div className="font-bold">{team.pendingTasks || 0}</div>
          <div className="text-xs text-gray-500">Tasks</div>
        </div>
      </div>

      {/* Team Members Preview */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Team Members</span>
          <span className="text-xs text-gray-500">{memberCount} total</span>
        </div>
        <div className="flex -space-x-2">
          {displayMembers.map((member) => (
            <div 
              key={member.id} 
              className={`w-8 h-8 ${member.avatarColor} rounded-full border-2 border-white flex items-center justify-center text-white font-semibold text-sm`}
              title={`${member.name} - ${member.role}`}
            >
              {member.initials}
            </div>
          ))}
          
          {memberCount > 3 && (
            <div 
              className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-gray-600 text-xs font-semibold"
              title={`${memberCount - 3} more members`}
            >
              +{memberCount - 3}
            </div>
          )}
          
          {memberCount === 0 && (
            <div 
              className="w-8 h-8 bg-gray-100 rounded-full border-2 border-white flex items-center justify-center text-gray-400 text-sm"
              title="No members yet"
            >
              <FaUser />
            </div>
          )}
        </div>
      </div>

      {/* Team Lead */}
      <div className="flex items-center justify-between pt-3 border-t">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-xs font-semibold mr-2">
            <FaUser />
          </div>
          <span className="text-sm text-gray-600">
            Lead: {team.teamLead || 'Not assigned'}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          Created: {team.createdAt}
        </div>
      </div>
    </div>
  );
};

export default TeamCard;