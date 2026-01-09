// src/components/Teams/AddTeamModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaSave, FaUsers, FaProjectDiagram } from 'react-icons/fa';
import Button from '../UI/Button';
import Input from '../UI/Input';

const AddTeamModal = ({ onClose, onSave }) => {
  const [teamData, setTeamData] = useState({
    name: '',
    description: '',
    color: 'bg-blue-500',
    teamLead: '',
    department: ''
  });

  const colors = [
    { name: 'Blue', value: 'bg-blue-500' },
    { name: 'Purple', value: 'bg-purple-500' },
    { name: 'Green', value: 'bg-green-500' },
    { name: 'Yellow', value: 'bg-yellow-500' },
    { name: 'Red', value: 'bg-red-500' },
    { name: 'Pink', value: 'bg-pink-500' },
    { name: 'Indigo', value: 'bg-indigo-500' },
    { name: 'Teal', value: 'bg-teal-500' },
  ];

  const departments = [
    'Marketing',
    'Development',
    'Design',
    'Sales',
    'Support',
    'HR',
    'Operations',
    'Finance',
    'Product'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTeamData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!teamData.name.trim()) {
      alert('Please enter a team name');
      return;
    }

    onSave(teamData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md animate-fade-in">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
              <FaUsers />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Create New Team</h3>
              <p className="text-gray-600">Add a new team to your organization</p>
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
              Team Name *
            </label>
            <Input
              name="name"
              value={teamData.name}
              onChange={handleChange}
              placeholder="e.g., Marketing Team"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={teamData.description}
              onChange={handleChange}
              placeholder="Team purpose and responsibilities"
              className="input-field min-h-24"
              rows="3"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Team Color
            </label>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setTeamData(prev => ({ ...prev, color: color.value }))}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
                    teamData.color === color.value
                      ? 'ring-2 ring-blue-500 ring-offset-2 bg-gray-100'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className={`w-4 h-4 ${color.value} rounded-full`}></div>
                  <span>{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Team Lead
              </label>
              <Input
                name="teamLead"
                value={teamData.teamLead}
                onChange={handleChange}
                placeholder="Team lead name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <select
                name="department"
                value={teamData.department}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" icon={<FaSave />}>
              Create Team
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTeamModal;