// src/pages/Teams/Teams.jsx
import React, { useState } from 'react';
import { FaPlus, FaSearch, FaFilter, FaUserPlus, FaUsers, FaChartLine } from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Input from '../../components/UI/Input';
import TeamCard from '../../components/Teams/TeamsCard';
import TeamMembers from '../../components/Teams/TeamMembers';
import AddTeamModal from '../../components/Teams/AddTeamModal';
import AddMemberModal from '../../components/Teams/AddMemberModal';

const Teams = () => {
  const { teams, addTeam, addTeamMember } = useAppContext();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'all', label: 'All Teams', count: teams.length },
    { id: 'my', label: 'My Teams', count: teams.filter(t => t.isFavorite).length },
    { id: 'favorites', label: 'Favorites', count: teams.filter(t => t.isFavorite).length },
    { id: 'archived', label: 'Archived', count: 0 },
  ];

  const stats = [
    { 
      label: 'Total Teams', 
      value: teams.length, 
      color: 'text-blue-600' 
    },
    { 
      label: 'Total Members', 
      value: teams.reduce((acc, team) => acc + team.members, 0), 
      color: 'text-green-600' 
    },
    { 
      label: 'Active Projects', 
      value: teams.reduce((acc, team) => acc + team.projects, 0), 
      color: 'text-purple-600' 
    },
    { 
      label: 'Pending Tasks', 
      value: teams.reduce((acc, team) => acc + team.pendingTasks, 0), 
      color: 'text-yellow-600' 
    },
  ];

  const filteredTeams = teams.filter(team => {
    if (activeTab === 'my' && !team.isFavorite) return false;
    if (activeTab === 'favorites' && !team.isFavorite) return false;
    if (activeTab === 'archived') return false;
    if (searchTerm && !team.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
        !team.description.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const handleSelectTeam = (team) => {
    setSelectedTeam(team);
  };

  const handleAddMember = () => {
    setShowAddMemberModal(true);
  };

  const handleAddTeam = (teamData) => {
    const newTeam = addTeam(teamData);
    setSelectedTeam(newTeam);
  };

  const handleAddMemberToTeam = (memberData) => {
    if (!selectedTeam) {
      alert('Please select a team first!');
      return;
    }
    
    addTeamMember(selectedTeam.id, memberData);
    setShowAddMemberModal(false);
    
    // Update selected team
    setSelectedTeam(prev => ({
      ...prev,
      members: prev.members + 1,
      membersList: [...prev.membersList, {
        id: Date.now(),
        ...memberData
      }]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Teams</h1>
          <p className="text-gray-600">Manage your teams and team members</p>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            icon={<FaUserPlus />}
            onClick={handleAddMember}
          >
            Add Member
          </Button>
          <Button 
            variant="primary" 
            icon={<FaPlus />}
            onClick={() => setShowAddTeamModal(true)}
          >
            New Team
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="text-center">
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
            <div className="text-gray-600 mt-1">{stat.label}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Teams List */}
        <div className="lg:col-span-2">
          <Card>
            {/* Tabs and Search */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex space-x-2 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {tab.label}
                    <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-64">
                  <Input
                    placeholder="Search teams..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={<FaSearch />}
                  />
                </div>
                <Button variant="outline" icon={<FaFilter />}>
                  Filter
                </Button>
              </div>
            </div>

            {/* Teams Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTeams.map((team) => (
                <TeamCard
                  key={team.id}
                  team={team}
                  isSelected={selectedTeam?.id === team.id}
                  onSelect={() => handleSelectTeam(team)}
                />
              ))}
            </div>

            {/* Empty State */}
            {filteredTeams.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">👥</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No teams found</h3>
                <p className="text-gray-600 mb-6">Try changing your filters or create a new team</p>
                <Button 
                  variant="primary" 
                  icon={<FaPlus />}
                  onClick={() => setShowAddTeamModal(true)}
                >
                  Create New Team
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Right Column - Team Details */}
        <div>
          {selectedTeam ? (
            <TeamMembers 
              team={selectedTeam}
              onAddMember={() => setShowAddMemberModal(true)}
            />
          ) : (
            <Card className="text-center py-12">
              <div className="text-6xl mb-4">👈</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">Select a Team</h3>
              <p className="text-gray-600">Click on a team to view its members and details</p>
            </Card>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddTeamModal && (
        <AddTeamModal
          onClose={() => setShowAddTeamModal(false)}
          onSave={handleAddTeam}
        />
      )}

      {showAddMemberModal && (
        <AddMemberModal
          team={selectedTeam}
          onClose={() => setShowAddMemberModal(false)}
          onSave={handleAddMemberToTeam}
        />
      )}
    </div>
  );
};

export default Teams;