// src/components/UI/StatCard.jsx
import React from 'react';

const StatCard = ({ label, value, icon, color, change }) => {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    purple: 'bg-purple-500',
    red: 'bg-red-500',
  };

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {change && (
            <span className={`text-sm ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {change} from last week
            </span>
          )}
        </div>
        <div className={`${colorClasses[color] || 'bg-gray-500'} p-3 rounded-full text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;