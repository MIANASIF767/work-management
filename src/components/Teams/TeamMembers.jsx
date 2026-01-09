// src/components/Teams/TeamMembers.jsx
import React, { useState } from 'react';
import { FaUserPlus, FaEnvelope, FaPhone, FaUser, FaCrown, FaEllipsisH, FaSearch } from 'react-icons/fa';
import Card from '../UI/Card';
import Button from '../UI/Button';
import Input from '../UI/Input';
import { useAppContext } from '../../context/AppContext';

const TeamMembers = ({ team, onAddMember }) => {
  const { getTeamMembers, getAllMembers, getAvailableMembersForTeam, addTeamMember } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddMember, setShowAddMember] = useState(false);
  const [availableMembers, setAvailableMembers] = useState([]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return 'bg-green-500';
      case 'offline': return 'bg-gray-400';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  // Get team members
  const teamMembers = getTeamMembers(team.id);
  
  // Filter members based on search
  const filteredMembers = teamMembers.filter(member => 
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddMemberClick = () => {
    const available = getAvailableMembersForTeam(team.id);
    setAvailableMembers(available);
    setShowAddMember(true);
  };

  const handleAddMemberToTeam = (memberId) => {
    addTeamMember(team.id, memberId);
    setShowAddMember(false);
    onAddMember && onAddMember();
  };

  return (
    <Card>
      {/* Team Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <div className={`w-12 h-12 ${team.color} rounded-lg flex items-center justify-center text-white font-bold text-xl mr-3`}>
            {team.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-xl">{team.name}</h3>
            <p className="text-gray-600">
              {team.memberIds?.length || 0} members • {team.projectIds?.length || 0} projects
            </p>
          </div>
        </div>
        <Button
          variant="primary"
          size="small"
          icon={<FaUserPlus />}
          onClick={handleAddMemberClick}
        >
          Add Member
        </Button>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-500">Active Projects</div>
          <div className="text-2xl font-bold">{team.projectIds?.length || 0}</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-500">Pending Tasks</div>
          <div className="text-2xl font-bold">{team.pendingTasks || 0}</div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <Input
          placeholder="Search team members..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={<FaSearch />}
        />
      </div>

      {/* Members List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="font-semibold text-gray-700">Team Members</h4>
          <span className="text-sm text-gray-500">
            {filteredMembers.length} of {teamMembers.length}
          </span>
        </div>
        
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <div key={member.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg group">
              <div className="flex items-center">
                <div className="relative">
                  <div className={`w-10 h-10 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold`}>
                    {member.initials}
                  </div>
                  <div className={`absolute bottom-0 right-0 w-3 h-3 ${getStatusColor(member.status)} rounded-full border-2 border-white`}></div>
                </div>
                <div className="ml-3">
                  <div className="flex items-center">
                    <h5 className="font-medium">{member.name}</h5>
                    {team.teamLead === member.name && (
                      <FaCrown className="ml-2 text-yellow-500 text-sm" />
                    )}
                  </div>
                  <p className="text-sm text-gray-500">{member.role}</p>
                  <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500">
                    <div className="flex items-center">
                      <FaEnvelope className="mr-1" />
                      {member.email}
                    </div>
                    {member.phone && (
                      <div className="flex items-center">
                        <FaPhone className="mr-1" />
                        {member.phone}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <FaEllipsisH />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">👤</div>
            <p className="text-gray-600">No members found</p>
            <p className="text-sm text-gray-500 mt-1">
              {searchTerm ? 'Try a different search term' : 'Add members to build your team'}
            </p>
          </div>
        )}
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Add Member to Team</h3>
              <button onClick={() => setShowAddMember(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <FaEllipsisH />
              </button>
            </div>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {availableMembers.length > 0 ? (
                availableMembers.map((member) => (
                  <div key={member.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 ${member.avatarColor} rounded-full flex items-center justify-center text-white font-semibold mr-3`}>
                        {member.initials}
                      </div>
                      <div>
                        <h5 className="font-medium">{member.name}</h5>
                        <p className="text-sm text-gray-500">{member.role}</p>
                      </div>
                    </div>
                    <Button
                      size="small"
                      variant="primary"
                      onClick={() => handleAddMemberToTeam(member.id)}
                    >
                      Add
                    </Button>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-gray-500">
                  No available members to add
                </div>
              )}
            </div>
            
            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
              <Button variant="outline" onClick={() => setShowAddMember(false)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="mt-6 pt-6 border-t">
        <h4 className="font-semibold text-gray-700 mb-3">Team Activity</h4>
        <div className="space-y-2">
          <div className="text-sm p-2 bg-blue-50 rounded">
            <span className="font-medium">{team.teamLead || 'Team'}</span> created this team
            <div className="text-xs text-gray-500">{team.createdAt}</div>
          </div>
          {teamMembers.length > 0 && (
            <div className="text-sm p-2 bg-green-50 rounded">
              <span className="font-medium">{teamMembers.length} members</span> added to the team
              <div className="text-xs text-gray-500">Recently</div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default TeamMembers;