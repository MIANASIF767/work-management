// src/components/Tasks/AddTaskModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaSave, FaCalendar, FaFlag, FaUser, FaProjectDiagram, FaUsers } from 'react-icons/fa'; // ✅ FaUsers is here!
import Button from '../UI/Button';
import Input from '../UI/Input';
import TeamSelector from '../UI/TeamSelector';
import { useAppContext } from '../../context/AppContext';

const AddTaskModal = ({ onClose, onSave, projects = [], isKanban = false }) => {
  const { getAllTeams, getAllMembers } = useAppContext();
  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    projectId: projects[0]?.id || '',
    priority: 'medium',
    dueDate: '',
    assignedTo: [], // Array of member IDs
    status: 'pending',
    teamId: null // Optional team assignment
  });

  const priorities = [
    { value: 'low', label: 'Low', color: 'text-green-600' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-600' },
    { value: 'high', label: 'High', color: 'text-red-600' }
  ];

  const statuses = [
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'on-hold', label: 'On Hold' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData(prev => ({ ...prev, [name]: value }));
  };

  const handleTeamSelect = (selectedIds) => {
    setTaskData(prev => ({ ...prev, assignedTo: selectedIds }));
  };

  const handleTeamAssignment = (teamId) => {
    setTaskData(prev => ({ 
      ...prev, 
      teamId: teamId || null,
      // If team is selected, clear individual assignments
      assignedTo: teamId ? [] : prev.assignedTo 
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskData.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    // Validate that we have either team assignment or individual assignments
    if (!taskData.teamId && taskData.assignedTo.length === 0) {
      alert('Please assign the task to a team or team members');
      return;
    }

    const finalTaskData = {
      ...taskData,
      timeEstimate: '1:00m',
      dueDate: taskData.dueDate || new Date().toISOString().split('T')[0]
    };

    onSave(finalTaskData);
  };

  // Get selected project
  const selectedProject = projects.find(p => p.id == taskData.projectId);
  
  // Get teams for selected project
  const projectTeams = selectedProject 
    ? getAllTeams().filter(team => selectedProject.teamId === team.id)
    : [];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg animate-fade-in max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
              <FaProjectDiagram />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Create New Task</h3>
              <p className="text-gray-600">Add a new task to your workflow</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <FaTimes />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Title *
            </label>
            <Input
              name="title"
              value={taskData.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={taskData.description}
              onChange={handleChange}
              placeholder="Task details and requirements..."
              className="input-field min-h-24"
              rows="3"
            />
          </div>

          {projects.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project
              </label>
              <select
                name="projectId"
                value={taskData.projectId}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select Project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Due Date
              </label>
              <Input
                type="date"
                name="dueDate"
                value={taskData.dueDate}
                onChange={handleChange}
                icon={<FaCalendar />}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <div className="flex space-x-2">
                {priorities.map((priority) => (
                  <button
                    key={priority.value}
                    type="button"
                    onClick={() => setTaskData(prev => ({ ...prev, priority: priority.value }))}
                    className={`px-3 py-2 rounded-lg font-medium ${priority.color} ${
                      taskData.priority === priority.value
                        ? 'bg-gray-100'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    {priority.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Team Assignment Section */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assign to Team
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => handleTeamAssignment(null)}
                  className={`px-3 py-2 rounded-lg font-medium ${
                    !taskData.teamId
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Individual Members
                </button>
                
                {getAllTeams().map((team) => (
                  <button
                    key={team.id}
                    type="button"
                    onClick={() => handleTeamAssignment(team.id)}
                    className={`px-3 py-2 rounded-lg font-medium ${
                      taskData.teamId === team.id
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {team.name}
                  </button>
                ))}
              </div>
              
              {taskData.teamId && (
                <div className="text-sm text-purple-600 bg-purple-50 p-3 rounded-lg">
                  <FaUsers className="inline mr-2" />
                  Task will be assigned to the entire team
                </div>
              )}
            </div>

            {/* Individual Team Member Assignment */}
            {!taskData.teamId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assign to Team Members *
                </label>
                <TeamSelector
                  value={taskData.assignedTo}
                  onChange={handleTeamSelect}
                  placeholder="Search team members..."
                  allowTeams={false}
                  allowMembers={true}
                  maxSelections={5}
                />
              </div>
            )}
          </div>

          {!isKanban && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={taskData.status}
                onChange={handleChange}
                className="input-field"
              >
                {statuses.map((status) => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
          )}

          {/* Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-700 mb-2">Summary</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <div>• Task will be created with {taskData.priority} priority</div>
              <div>• Due date: {taskData.dueDate || 'Not set'}</div>
              {taskData.teamId ? (
                <div>• Assigned to: {getAllTeams().find(t => t.id === taskData.teamId)?.name || 'Team'}</div>
              ) : (
                <div>• Assigned to: {taskData.assignedTo.length} member(s)</div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end space-x-3 pt-6 border-t sticky bottom-0 bg-white">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" icon={<FaSave />}>
              Create Task
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaskModal;