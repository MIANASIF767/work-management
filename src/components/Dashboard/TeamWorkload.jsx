// src/components/Dashboard/TeamWorkload.jsx
import React from 'react';
import Card from '../UI/Card';

const TeamWorkload = () => {
  const teams = [
    { name: 'Design Team', workload: 65, color: 'bg-purple-500', members: 4 },
    { name: 'Development', workload: 85, color: 'bg-blue-500', members: 8 },
    { name: 'Marketing', workload: 45, color: 'bg-pink-500', members: 5 },
    { name: 'Sales', workload: 30, color: 'bg-green-500', members: 3 },
    { name: 'Support', workload: 55, color: 'bg-yellow-500', members: 6 },
  ];

  const getWorkloadColor = (percent) => {
    if (percent > 80) return 'bg-red-500';
    if (percent > 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <Card title="Team Workload">
      <div className="space-y-4">
        {teams.map((team, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{team.name}</span>
              <span className="text-gray-600">{team.workload}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
              <div 
                className={`h-full ${getWorkloadColor(team.workload)}`}
                style={{ width: `${team.workload}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{team.members} members</span>
              <span>{team.workload > 80 ? 'Overloaded' : team.workload > 60 ? 'Optimal' : 'Available'}</span>
            </div>
          </div>
        ))}
        
        <div className="pt-4 border-t">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Average Workload</span>
            <span className="font-semibold">56%</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TeamWorkload;