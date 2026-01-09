// src/components/Tasks/EditTaskModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaSave, FaCalendar, FaFlag, FaUser, FaProjectDiagram, FaTrash } from 'react-icons/fa';
import Button from '../UI/Button';
import Input from '../UI/Input';

const EditTaskModal = ({ task, onClose, onSave, projects = [] }) => {
  const [taskData, setTaskData] = useState({
    title: task.title || '',
    description: task.description || '',
    project: task.project || '',
    priority: task.priority || 'medium',
    dueDate: task.dueDate || '',
    assignedTo: task.assignedTo || '',
    status: task.status || 'pending',
    time: task.time || '1:00m'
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
    { value: 'on-hold', label: 'On Hold' },
    { value: 'overdue', label: 'Overdue' }
  ];

  const timeOptions = [
    '0:15m', '0:30m', '0:45m', '1:00m', '1:30m', '2:00m', 
    '3:00m', '4:00m', '6:00m', '8:00m'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!taskData.title.trim()) {
      alert('Please enter a task title');
      return;
    }

    onSave(taskData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md animate-fade-in">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
              <FaProjectDiagram />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Edit Task</h3>
              <p className="text-gray-600">Update task details</p>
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project
              </label>
              <select
                name="project"
                value={taskData.project}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Select Project</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.name}>{project.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time Estimate
              </label>
              <select
                name="time"
                value={taskData.time}
                onChange={handleChange}
                className="input-field"
              >
                {timeOptions.map((time) => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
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
                Assign To
              </label>
              <Input
                name="assignedTo"
                value={taskData.assignedTo}
                onChange={handleChange}
                placeholder="Team member"
                icon={<FaUser />}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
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
          </div>

          {/* Modal Footer */}
          <div className="flex justify-between space-x-3 pt-6 border-t">
            <Button 
              type="button" 
              variant="outline" 
              className="bg-red-50 text-red-600 hover:bg-red-100 border-red-200"
              onClick={onClose}
            >
              <FaTrash className="mr-2" />
              Cancel
            </Button>
            <div className="flex space-x-2">
              <Button type="submit" variant="primary" icon={<FaSave />}>
                Save Changes
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;