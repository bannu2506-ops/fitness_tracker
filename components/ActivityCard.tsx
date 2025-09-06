
import React from 'react';

interface ActivityCardProps {
  title: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ title, value, unit, icon, color }) => {
  return (
    <div className="bg-gray-700/50 p-6 rounded-lg flex items-center space-x-4 transition-all duration-300 hover:bg-gray-700 hover:shadow-2xl hover:-translate-y-1">
      <div className={`p-3 rounded-full bg-gray-800 ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
        <p className="text-2xl font-bold text-white">
          {value} <span className="text-base font-normal text-gray-300">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default ActivityCard;
