// src/components/Projects/AddProjectModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaSave, FaProjectDiagram, FaDollarSign, FaCalendar, FaBuilding, FaUsers } from 'react-icons/fa';
import Button from '../UI/Button';
import Input from '../UI/Input';
import TeamSelector from '../UI/TeamSelector';
import { useAppContext } from '../../context/AppContext';

const AddProjectModal = ({ onClose, onSave }) => {
  const { getAllTeams, getAllMembers, getTeamMembers } = useAppContext();
  const [projectData, setProjectData] = useState({
    name: '',
    description: '',
    client: '',
    teamId: '', // Reference to team ID
    memberIds: [], // Initial project members
    budget: '',
    deadline: '',
    status: 'planning',
    priority: 'medium'
  });

  const priorities = ['low', 'medium', 'high'];
  const statuses = ['planning', 'active', 'on-hold', 'completed'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProjectData(prev => ({ ...prev, [name]: value }));
  };

  const handleTeamChange = (teamId) => {
    setProjectData(prev => {
      const newData = { ...prev, teamId };
      
      // When team is selected, auto-add all team members
      if (teamId) {
        const team = getAllTeams().find(t => t.id == teamId);
        if (team) {
          newData.memberIds = [...team.memberIds];
        }
      }
      
      return newData;
    });
  };

  const handleMemberSelect = (selectedIds) => {
    setProjectData(prev => ({ ...prev, memberIds: selectedIds }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!projectData.name.trim() || !projectData.client.trim() || !projectData.budget.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    if (!projectData.teamId) {
      alert('Please select a team for the project');
      return;
    }

    // Format budget
    const formattedBudget = projectData.budget.startsWith('$') 
      ? projectData.budget 
      : `$${projectData.budget}`;

    // Get selected team
    const selectedTeam = getAllTeams().find(t => t.id == projectData.teamId);

    const finalProjectData = {
      ...projectData,
      budget: formattedBudget,
      deadline: projectData.deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      clientLogo: projectData.client.substring(0, 2).toUpperCase(),
      progress: 0,
      tasks: [],
      messages: [],
      teamName: selectedTeam?.name || '',
      // Ensure memberIds is always an array
      memberIds: Array.isArray(projectData.memberIds) ? projectData.memberIds : []
    };

    onSave(finalProjectData);
  };

  // Get selected team
  const selectedTeam = projectData.teamId ? getAllTeams().find(t => t.id == projectData.teamId) : null;
  
  // Get team members
  const teamMembers = selectedTeam ? getTeamMembers(selectedTeam.id) : [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
              <FaProjectDiagram />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Create New Project</h3>
              <p className="text-gray-600">Add a new project to your workspace</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <FaTimes />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Name *
              </label>
              <Input
                name="name"
                value={projectData.name}
                onChange={handleChange}
                placeholder="e.g., Marketing Campaign Q2"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client Name *
              </label>
              <Input
                name="client"
                value={projectData.client}
                onChange={handleChange}
                placeholder="Client Company Name"
                icon={<FaBuilding />}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={projectData.description}
              onChange={handleChange}
              placeholder="Project goals, objectives, and scope..."
              className="input-field min-h-24"
              rows="3"
            />
          </div>

          {/* Team Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Team *
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
              {getAllTeams().map((team) => (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => handleTeamChange(team.id)}
                  className={`p-4 rounded-lg border text-left transition-all ${
                    projectData.teamId == team.id
                      ? 'border-purple-500 bg-purple-50 ring-2 ring-purple-200'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-purple-25'
                  }`}
                >
                  <div className="flex items-center mb-2">
                    <div className={`w-8 h-8 ${team.color} rounded-lg flex items-center justify-center text-white font-bold mr-2`}>
                      {team.name.charAt(0)}
                    </div>
                    <div className="font-medium">{team.name}</div>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{team.description}</p>
                  <div className="text-xs text-gray-500 mt-2">
                    {team.memberIds?.length || 0} members
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Team Members Selection */}
          {selectedTeam && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Team Members
              </label>
              <div className="bg-purple-50 p-4 rounded-lg mb-3">
                <div className="flex items-center mb-3">
                  <FaUsers className="text-purple-600 mr-2" />
                  <span className="font-medium text-purple-800">
                    {selectedTeam.name} Team ({teamMembers.length} members)
                  </span>
                </div>
                
                <TeamSelector
                  value={projectData.memberIds}
                  onChange={handleMemberSelect}
                  placeholder="Select team members for this project..."
                  allowTeams={false}
                  allowMembers={true}
                />
                
                <div className="mt-3 text-sm text-gray-600">
                  <p>All team members are pre-selected. You can remove members if needed.</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Budget *
              </label>
              <Input
                name="budget"
                value={projectData.budget}
                onChange={handleChange}
                placeholder="e.g., 15000"
                icon={<FaDollarSign />}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deadline
              </label>
              <Input
                type="date"
                name="deadline"
                value={projectData.deadline}
                onChange={handleChange}
                icon={<FaCalendar />}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <div className="flex space-x-2">
                {priorities.map((priority) => (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => setProjectData(prev => ({ ...prev, priority }))}
                    className={`px-4 py-2 rounded-lg font-medium capitalize ${
                      projectData.priority === priority
                        ? priority === 'high' ? 'bg-red-100 text-red-800' :
                          priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Initial Status
              </label>
              <div className="flex space-x-2">
                {statuses.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setProjectData(prev => ({ ...prev, status }))}
                    className={`px-4 py-2 rounded-lg font-medium capitalize ${
                      projectData.status === status
                        ? status === 'active' ? 'bg-green-100 text-green-800' :
                          status === 'completed' ? 'bg-blue-100 text-blue-800' :
                          status === 'on-hold' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Project Summary */}
          {selectedTeam && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-700 mb-2">Project Summary</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <div>• Team: {selectedTeam.name}</div>
                <div>• Team Members: {projectData.memberIds.length} selected</div>
                <div>• Budget: ${projectData.budget}</div>
                <div>• Deadline: {projectData.deadline || 'Not set'}</div>
                <div>• Priority: {projectData.priority}</div>
                <div>• Status: {projectData.status}</div>
              </div>
            </div>
          )}

          {/* Modal Footer */}
          <div className="flex justify-end space-x-3 pt-6 border-t sticky bottom-0 bg-white">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              variant="primary" 
              icon={<FaSave />}
              disabled={!projectData.teamId}
            >
              Create Project
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProjectModal;