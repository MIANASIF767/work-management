// src/components/Dashboard/CalendarView.jsx
import React from 'react';
import Card from '../UI/Card';
import Button from '../UI/Button';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const CalendarView = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  const events = {
    9: ['Team Meeting', 'Client Call'],
    12: ['Lunch with Team'],
    15: ['Project Review'],
    18: ['Weekly Planning'],
    22: ['Deadline: Blog Posts'],
    25: ['Holiday'],
  };

  return (
    <Card 
      title="Calendar"
      action={
        <div className="flex space-x-2">
          <Button variant="outline" size="small">
            <FaChevronLeft />
          </Button>
          <Button variant="outline" size="small">
            Today
          </Button>
          <Button variant="outline" size="small">
            <FaChevronRight />
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Days Header */}
        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => (
            <div key={day} className="text-center font-semibold text-gray-500 text-sm py-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 35 }).map((_, index) => {
            const day = index - 3 + 1; // Start from 1
            const hasEvents = events[day];
            
            return (
              <div
                key={index}
                className={`min-h-20 p-2 border rounded-lg ${
                  day === new Date().getDate() 
                    ? 'bg-blue-50 border-blue-200' 
                    : 'border-gray-200'
                } ${
                  day < 1 || day > 31 
                    ? 'opacity-30' 
                    : 'hover:bg-gray-50 cursor-pointer'
                }`}
              >
                {day > 0 && day <= 31 && (
                  <>
                    <div className="flex justify-between items-start">
                      <span className={`font-medium ${
                        day === new Date().getDate() 
                          ? 'text-blue-600' 
                          : 'text-gray-700'
                      }`}>
                        {day}
                      </span>
                      {hasEvents && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    
                    {hasEvents && (
                      <div className="mt-2 space-y-1">
                        {events[day].slice(0, 2).map((event, i) => (
                          <div 
                            key={i} 
                            className="text-xs p-1 bg-blue-100 text-blue-800 rounded truncate"
                          >
                            {event}
                          </div>
                        ))}
                        {events[day].length > 2 && (
                          <div className="text-xs text-gray-500 text-center">
                            +{events[day].length - 2} more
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
      </div>
    </Card>
  );
};

export default CalendarView;