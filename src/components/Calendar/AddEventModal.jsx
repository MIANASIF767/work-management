// src/components/Calendar/AddEventModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaSave, FaCalendar, FaClock, FaTag, FaUsers } from 'react-icons/fa';
import Button from '../UI/Button';
import Input from '../UI/Input';
import TeamSelector from '../UI/TeamSelector';
import { useAppContext } from '../../context/AppContext';

const AddEventModal = ({ date, month, year, onClose, onSave }) => {
  const { getAllTeams, getAllMembers } = useAppContext();
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    type: 'meeting',
    startTime: '09:00',
    endTime: '10:00',
    assignedTo: [], // Array of member IDs
    teamId: null, // Optional team assignment
    location: ''
  });

  const eventTypes = [
    { value: 'meeting', label: 'Meeting', color: 'bg-blue-100 text-blue-800' },
    { value: 'task', label: 'Task', color: 'bg-green-100 text-green-800' },
    { value: 'deadline', label: 'Deadline', color: 'bg-red-100 text-red-800' },
    { value: 'reminder', label: 'Reminder', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'event', label: 'Event', color: 'bg-purple-100 text-purple-800' },
  ];

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEventData(prev => ({ ...prev, [name]: value }));
  };

  const handleTeamSelect = (selectedIds) => {
    setEventData(prev => ({ ...prev, assignedTo: selectedIds }));
  };

  const handleTeamAssignment = (teamId) => {
    setEventData(prev => ({ 
      ...prev, 
      teamId: teamId || null,
      assignedTo: teamId ? [] : prev.assignedTo 
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!eventData.title.trim()) {
      alert('Please enter an event title');
      return;
    }

    // Validate participants
    if (!eventData.teamId && eventData.assignedTo.length === 0) {
      alert('Please add participants (team or members)');
      return;
    }

    const dueDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
    
    onSave({
      ...eventData,
      dueDate,
      time: `${eventData.startTime} - ${eventData.endTime}`,
      status: 'pending'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-lg animate-fade-in max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mr-3">
              <FaCalendar />
            </div>
            <div>
              <h3 className="text-xl font-semibold">Add New Event</h3>
              <p className="text-gray-600">
                {date} {months[month]} {year}
              </p>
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
                Start Time
              </label>
              <Input
                type="time"
                name="startTime"
                value={eventData.startTime}
                onChange={handleChange}
                icon={<FaClock />}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Time
              </label>
              <Input
                type="time"
                name="endTime"
                value={eventData.endTime}
                onChange={handleChange}
                icon={<FaClock />}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Type
            </label>
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setEventData(prev => ({ ...prev, type: type.value }))}
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    eventData.type === type.value
                      ? `${type.color} ring-2 ring-offset-2 ring-blue-500`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Participants Section */}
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
                    !eventData.teamId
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
                      eventData.teamId === team.id
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {team.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Individual Participants */}
            {!eventData.teamId && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Participants *
                </label>
                <TeamSelector
                  value={eventData.assignedTo}
                  onChange={handleTeamSelect}
                  placeholder="Search team members..."
                  allowTeams={false}
                  allowMembers={true}
                />
              </div>
            )}

            {eventData.teamId && (
              <div className="text-sm text-purple-600 bg-purple-50 p-3 rounded-lg">
                <FaUsers className="inline mr-2" />
                Event will include all members of {getAllTeams().find(t => t.id === eventData.teamId)?.name}
              </div>
            )}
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

          {/* Event Summary */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-700 mb-2">Event Summary</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <div>• Date: {date} {months[month]} {year}</div>
              <div>• Time: {eventData.startTime} - {eventData.endTime}</div>
              <div>• Type: {eventTypes.find(t => t.value === eventData.type)?.label}</div>
              {eventData.teamId ? (
                <div>• Participants: Entire team</div>
              ) : (
                <div>• Participants: {eventData.assignedTo.length} member(s)</div>
              )}
              {eventData.location && <div>• Location: {eventData.location}</div>}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t sticky bottom-0 bg-white">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" icon={<FaSave />}>
              Add Event
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEventModal;