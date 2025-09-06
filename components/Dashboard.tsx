
import React from 'react';
import type { ActivityLog } from '../types';
import ActivityCard from './ActivityCard';
import { FlameIcon, FootprintsIcon, CalendarIcon } from './icons';

interface DashboardProps {
  latestLog: ActivityLog;
}

const Dashboard: React.FC<DashboardProps> = ({ latestLog }) => {
  const formattedDate = new Date(latestLog.date + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-4">Today's Activity</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <ActivityCard
          title="Calories Burned"
          value={latestLog.calories.toLocaleString()}
          unit="kcal"
          icon={<FlameIcon className="h-8 w-8" />}
          color="text-red-400"
        />
        <ActivityCard
          title="Steps Taken"
          value={latestLog.steps.toLocaleString()}
          unit="steps"
          icon={<FootprintsIcon className="h-8 w-8" />}
          color="text-green-400"
        />
         <ActivityCard
          title="Date"
          value={formattedDate}
          unit=""
          icon={<CalendarIcon className="h-8 w-8" />}
          color="text-blue-400"
        />
      </div>
    </section>
  );
};

export default Dashboard;
