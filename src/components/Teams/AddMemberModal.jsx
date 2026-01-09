// src/components/Teams/AddMemberModal.jsx (updated)
import React, { useState } from 'react';
import { FaTimes, FaSave, FaUserPlus, FaEnvelope, FaUser, FaBriefcase, FaPhone } from 'react-icons/fa';
import Button from '../UI/Button';
import Input from '../UI/Input';

const AddMemberModal = ({ team, onClose, onSave }) => {
  const [memberData, setMemberData] = useState({
    name: '',
    email: '',
    role: '',
    phone: '',
    department: team?.name || team?.team || '',
    joinDate: new Date().toISOString().split('T')[0],
    tasks: 0
  });

  const roles = [
    'Project Manager',
    'Team Lead',
    'Developer',
    'Designer',
    'Content Writer',
    'Marketer',
    'Analyst',
    'QA Tester',
    'Support',
    'Intern'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setMemberData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMember = {
      ...memberData,
      id: Date.now(),
      avatarColor: getRandomColor(),
      status: 'online',
      tasks: Math.floor(Math.random() * 10) + 1 // Random task count
    };
    
    onSave(newMember);
    setMemberData({
      name: '',
      email: '',
      role: '',
      phone: '',
      department: team?.name || team?.team || '',
      joinDate: new Date().toISOString().split('T')[0],
      tasks: 0
    });
  };

  const getRandomColor = () => {
    const colors = [
      'bg-blue-500',
      'bg-purple-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-red-500',
      'bg-pink-500',
      'bg-indigo-500',
      'bg-teal-500'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md animate-fade-in">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mr-3">
              <FaUserPlus />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Add Team Member</h3>
              <p className="text-gray-600">
                {team ? `Add member to ${team.name}` : 'Add new team member'}
              </p>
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
              Full Name *
            </label>
            <Input
              name="name"
              value={memberData.name}
              onChange={handleChange}
              placeholder="John Doe"
              icon={<FaUser />}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <Input
              type="email"
              name="email"
              value={memberData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              icon={<FaEnvelope />}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role *
              </label>
              <select
                name="role"
                value={memberData.role}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select Role</option>
                {roles.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <Input
                name="phone"
                value={memberData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                icon={<FaPhone />}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department/Project
            </label>
            <Input
              name="department"
              value={memberData.department}
              onChange={handleChange}
              placeholder={team?.name || 'Department'}
              icon={<FaBriefcase />}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Join Date
            </label>
            <Input
              type="date"
              name="joinDate"
              value={memberData.joinDate}
              onChange={handleChange}
            />
          </div>

          {/* Modal Footer */}
          <div className="flex justify-end space-x-3 pt-6 border-t">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" icon={<FaSave />}>
              Add Member
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMemberModal;