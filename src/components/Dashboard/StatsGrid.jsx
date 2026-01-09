// src/components/Dashboard/StatsGrid.jsx
import React from 'react';

const StatsGrid = ({ stats }) => {
  const getColorClass = (color) => {
    switch(color) {
      case 'green': return 'text-green-600 bg-green-50';
      case 'yellow': return 'text-yellow-600 bg-yellow-50';
      case 'blue': return 'text-blue-600 bg-blue-50';
      case 'purple': return 'text-purple-600 bg-purple-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className={`p-6 rounded-lg border ${getColorClass(stat.color)} hover:shadow-md transition-shadow cursor-pointer`}
          onClick={() => alert(`View ${stat.label} details`)}
        >
          <div className="flex justify-between items-start">
            <div>
              <div className="text-sm font-medium opacity-75">{stat.label}</div>
              <div className="text-3xl font-bold mt-2">{stat.value}</div>
              <div className="text-sm mt-2 opacity-75">{stat.change}</div>
            </div>
            <div className="text-2xl">{stat.icon}</div>
          </div>
          <div className="mt-4 pt-4 border-t border-opacity-20">
            <button 
              className="text-sm font-medium hover:opacity-75 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                alert(`Detailed view for ${stat.label}`);
              }}
            >
              View details →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;