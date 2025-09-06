
import React, { useState } from 'react';
import type { ActivityLog } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import LogActivityForm from './components/LogActivityForm';
import WorkoutPlanner from './components/WorkoutPlanner';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activityLog, setActivityLog] = useState<ActivityLog>({
    date: new Date().toLocaleDateString('en-CA'),
    steps: 8250,
    calories: 2100,
  });

  const handleLogActivity = (newLog: Omit<ActivityLog, 'date'>) => {
    setActivityLog({
      ...newLog,
      date: new Date().toLocaleDateString('en-CA'),
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Dashboard latestLog={activityLog} />
            <WorkoutPlanner />
          </div>
          <div className="lg:col-span-1">
            <LogActivityForm onLogActivity={handleLogActivity} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
