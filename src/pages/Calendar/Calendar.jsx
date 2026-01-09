// src/pages/Calendar/Calendar.jsx
import React, { useState } from 'react';
import { 
  FaPlus, FaChevronLeft, FaChevronRight, FaCalendar, 
  FaCalendarAlt, FaTimes, FaEdit, FaTrash, FaCheckCircle 
} from 'react-icons/fa';
import { useAppContext } from '../../context/AppContext';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import AddEventModal from '../../components/Calendar/AddEventModal';
import EditEventModal from '../../components/Calendar/EditEventModal';

const Calendar = () => {
  const { tasks, addTask, updateTask, deleteTask } = useAppContext();
  const [view, setView] = useState('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showEditEventModal, setShowEditEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  // Get events from tasks
  const getEventsForDate = (day) => {
    return tasks.filter(task => {
      if (task.dueDate === 'Today' && day === new Date().getDate()) return true;
      if (task.dueDate === 'Tomorrow' && day === new Date().getDate() + 1) return true;
      // For actual dates
      if (task.dueDate && task.dueDate.includes('-')) {
        const taskDate = new Date(task.dueDate);
        return taskDate.getDate() === day && 
               taskDate.getMonth() === currentDate.getMonth() && 
               taskDate.getFullYear() === currentDate.getFullYear();
      }
      return false;
    });
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const handleAddEvent = (date) => {
    setSelectedDate(date);
    setShowAddEventModal(true);
  };

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setShowEditEventModal(true);
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteTask(eventId);
    }
  };

  const handleCompleteEvent = (eventId) => {
    updateTask(eventId, { status: 'completed' });
  };

  const renderDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

    const days = [];
    
    // Previous month days
    for (let i = 0; i < startDay; i++) {
      days.push(null);
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const days = renderDays();

  // Get upcoming events (next 7 days)
  const upcomingEvents = tasks
    .filter(task => task.dueDate && task.status !== 'completed')
    .sort((a, b) => {
      const getDateValue = (date) => {
        if (date === 'Today') return 0;
        if (date === 'Tomorrow') return 1;
        return new Date(date).getTime();
      };
      return getDateValue(a.dueDate) - getDateValue(b.dueDate);
    })
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Calendar</h1>
          <p className="text-gray-600">Schedule and manage your events</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="primary" icon={<FaPlus />} onClick={() => handleAddEvent(new Date().getDate())}>
            New Event
          </Button>
        </div>
      </div>

      {/* Calendar Controls */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="small" onClick={handlePrevMonth}>
                <FaChevronLeft />
              </Button>
              <h2 className="text-xl font-semibold">
                {months[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <Button variant="outline" size="small" onClick={handleNextMonth}>
                <FaChevronRight />
              </Button>
            </div>
            <Button variant="outline" size="small" onClick={handleToday}>
              Today
            </Button>
          </div>
          
          <div className="flex space-x-2">
            <Button 
              variant={view === 'day' ? 'primary' : 'outline'} 
              size="small"
              onClick={() => setView('day')}
              icon={<FaCalendarAlt />}
            >
              Day
            </Button>
            <Button 
              variant={view === 'week' ? 'primary' : 'outline'} 
              size="small"
              onClick={() => setView('week')}
              icon={<FaCalendarAlt />}
            >
              Week
            </Button>
            <Button 
              variant={view === 'month' ? 'primary' : 'outline'} 
              size="small"
              onClick={() => setView('month')}
              icon={<FaCalendar />}
            >
              Month
            </Button>
          </div>
        </div>
      </Card>

      {/* Calendar Grid */}
      <Card>
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {daysOfWeek.map((day) => (
            <div key={day} className="text-center font-semibold text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => {
            const today = new Date();
            const isToday = day === today.getDate() && 
                           currentDate.getMonth() === today.getMonth() && 
                           currentDate.getFullYear() === today.getFullYear();
            const events = getEventsForDate(day);
            const hasEvents = events.length > 0;

            return (
              <div
                key={index}
                className={`min-h-32 p-2 border rounded-lg ${
                  isToday 
                    ? 'bg-blue-50 border-blue-300' 
                    : 'border-gray-200'
                } ${
                  !day 
                    ? 'opacity-30 bg-gray-50' 
                    : 'hover:bg-gray-50 cursor-pointer'
                }`}
                onClick={() => day && handleAddEvent(day)}
              >
                {day && (
                  <>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`font-medium text-lg ${
                        isToday ? 'text-blue-600' : 'text-gray-700'
                      }`}>
                        {day}
                      </span>
                      <div className="flex space-x-1">
                        {hasEvents && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                        <Button 
                          size="xs"
                          variant="ghost"
                          className="opacity-0 hover:opacity-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddEvent(day);
                          }}
                        >
                          <FaPlus className="text-xs" />
                        </Button>
                      </div>
                    </div>
                    
                    {hasEvents && (
                      <div className="space-y-1">
                        {events.slice(0, 2).map((event) => (
                          <div 
                            key={event.id}
                            className={`text-xs p-1.5 rounded border truncate cursor-pointer ${
                              event.status === 'completed' ? 'bg-green-100 border-green-300' :
                              event.priority === 'high' ? 'bg-red-100 border-red-300' :
                              event.priority === 'medium' ? 'bg-yellow-100 border-yellow-300' :
                              'bg-blue-100 border-blue-300'
                            }`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditEvent(event);
                            }}
                            title={`${event.title} - ${event.project || 'Task'}`}
                          >
                            <div className="font-medium truncate">{event.title}</div>
                            <div className="text-gray-600 text-xs truncate">
                              {event.time} • {event.status}
                            </div>
                          </div>
                        ))}
                        {events.length > 2 && (
                          <div className="text-xs text-gray-500 text-center mt-1">
                            +{events.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Upcoming Events */}
      <Card title="Upcoming Events">
        <div className="space-y-4">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className="w-12 text-center">
                    <div className="text-2xl font-bold text-gray-700">
                      {event.dueDate === 'Today' ? 'TODAY' : 
                       event.dueDate === 'Tomorrow' ? 'TOM' : 
                       new Date(event.dueDate).getDate()}
                    </div>
                    <div className="text-xs text-gray-500">
                      {event.dueDate === 'Today' ? 'Today' : 
                       event.dueDate === 'Tomorrow' ? 'Tomorrow' : 
                       months[new Date(event.dueDate).getMonth()].substring(0, 3)}
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-gray-500">
                      {event.project} • {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => handleCompleteEvent(event.id)}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                    title="Mark as complete"
                  >
                    <FaCheckCircle />
                  </button>
                  <button 
                    onClick={() => handleEditEvent(event)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    title="Edit event"
                  >
                    <FaEdit />
                  </button>
                  <button 
                    onClick={() => handleDeleteEvent(event.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    title="Delete event"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-3">📅</div>
              <p className="text-lg">No upcoming events</p>
              <p className="mt-2">Add events to your calendar</p>
            </div>
          )}
        </div>
      </Card>

      {/* Calendar Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <div className="text-3xl font-bold text-blue-600">
            {tasks.filter(t => t.dueDate === 'Today').length}
          </div>
          <div className="text-gray-600 mt-1">Today's Events</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-green-600">
            {tasks.filter(t => t.status === 'completed').length}
          </div>
          <div className="text-gray-600 mt-1">Completed Events</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl font-bold text-red-600">
            {tasks.filter(t => t.status === 'overdue').length}
          </div>
          <div className="text-gray-600 mt-1">Overdue Events</div>
        </Card>
      </div>

      {/* Modals */}
      {showAddEventModal && (
        <AddEventModal
          date={selectedDate}
          month={currentDate.getMonth()}
          year={currentDate.getFullYear()}
          onClose={() => {
            setShowAddEventModal(false);
            setSelectedDate(null);
          }}
          onSave={(eventData) => {
            const taskData = {
              ...eventData,
              dueDate: eventData.dueDate || `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`,
              status: 'pending'
            };
            addTask(taskData);
            setShowAddEventModal(false);
          }}
        />
      )}

      {showEditEventModal && selectedEvent && (
        <EditEventModal
          event={selectedEvent}
          onClose={() => {
            setShowEditEventModal(false);
            setSelectedEvent(null);
          }}
          onSave={(eventData) => {
            updateTask(selectedEvent.id, eventData);
            setShowEditEventModal(false);
          }}
          onDelete={() => {
            handleDeleteEvent(selectedEvent.id);
            setShowEditEventModal(false);
          }}
        />
      )}
    </div>
  );
};

export default Calendar;