
import React from 'react';
import { DumbbellIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-lg">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <DumbbellIcon className="h-8 w-8 text-indigo-400" />
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            FitTrack AI
          </h1>
        </div>
        <span className="text-sm font-medium text-indigo-400">Your Personal Fitness Planner</span>
      </div>
    </header>
  );
};

export default Header;
