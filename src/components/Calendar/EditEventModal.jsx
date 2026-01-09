// src/components/Calendar/EditEventModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaSave, FaCalendar, FaClock, FaTag, FaUser, FaTrash } from 'react-icons/fa';
import Button from '../UI/Button';
import Input from '../UI/Input';

const EditEventModal = ({ event, onClose, onSave, onDelete }) => {
  const [eventData, setEventData] = useState({
    title: event.title || '',
    description: event.description || '',
    type: 'meeting',
    dueDate: event.dueDate || '',
    time: event.time || '09:00 - 10:00',
    assignedTo: event.assignedTo || '',
    location: '',
    status: event.status || 'pending'
  });

  const eventTypes = [
    { value: 'meeting', label: 'Meeting', color: 'bg-blue-100 text-blue-800' },
    { value: 'task', label: 'Task', color: 'bg-green-100 text-green-800' },
    { value: 'deadline', label: 'Deadline', color: 'bg-red-100 text-red-800' },
    { value: 'reminder', label: 'Reminder', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'event', label: 'Event', color: 'bg-purple-100 text-purple-800' },
  ];

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!eventData.title.trim()) {
      alert('Please enter an event title');
      return;
    }

    onSave(eventData);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      onDelete();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md animate-fade-in">
        <div className="flex justify-between items-center p-6 border-b">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
              <FaCalendar />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Edit Event</h3>
              <p className="text-gray-600">Update event details</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Title *
            </label>
            <Input
              name="title"
              value={eventData.title}
              onChange={handleChange}
              placeholder="Event title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={eventData.description}
              onChange={handleChange}
              placeholder="Event description..."
              className="input-field min-h-20"
              rows="2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <Input
                type="date"
                name="dueDate"
                value={eventData.dueDate}
                onChange={handleChange}
                icon={<FaCalendar />}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time
              </label>
              <Input
                name="time"
                value={eventData.time}
                onChange={handleChange}
                icon={<FaClock />}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Type
              </label>
              <select
                name="type"
                value={eventData.type}
                onChange={handleChange}
                className="input-field"
              >
                {eventTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                name="status"
                value={eventData.status}
                onChange={handleChange}
                className="input-field"
              >
                {statusOptions.map((status) => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assign To
              </label>
              <Input
                name="assignedTo"
                value={eventData.assignedTo}
                onChange={handleChange}
                placeholder="Team member"
                icon={<FaUser />}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <Input
                name="location"
                value={eventData.location}
                onChange={handleChange}
                placeholder="Meeting room or link"
                icon={<FaTag />}
              />
            </div>
          </div>

          <div className="flex justify-between space-x-3 pt-6 border-t">
            <Button 
              type="button" 
              variant="outline" 
              className="bg-red-50 text-red-600 hover:bg-red-100 border-red-200"
              onClick={handleDelete}
            >
              <FaTrash className="mr-2" />
              Delete Event
            </Button>
            <div className="flex space-x-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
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

export default EditEventModal;