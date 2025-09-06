
import React, { useState } from 'react';
import type { ActivityLog } from '../types';

interface LogActivityFormProps {
  onLogActivity: (newLog: Omit<ActivityLog, 'date'>) => void;
}

const LogActivityForm: React.FC<LogActivityFormProps> = ({ onLogActivity }) => {
  const [steps, setSteps] = useState('');
  const [calories, setCalories] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const stepsNum = parseInt(steps, 10);
    const caloriesNum = parseInt(calories, 10);

    if (isNaN(stepsNum) || isNaN(caloriesNum) || stepsNum <= 0 || caloriesNum <= 0) {
      setError('Please enter valid, positive numbers for steps and calories.');
      return;
    }

    onLogActivity({ steps: stepsNum, calories: caloriesNum });
    setSuccess('Activity logged successfully!');
    setSteps('');
    setCalories('');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg h-full">
      <h3 className="text-xl font-bold text-white mb-4">Log Your Daily Activity</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="steps" className="block text-sm font-medium text-gray-300 mb-1">
            Steps
          </label>
          <input
            type="number"
            id="steps"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            placeholder="e.g., 10000"
            className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="calories" className="block text-sm font-medium text-gray-300 mb-1">
            Calories Burned
          </label>
          <input
            type="number"
            id="calories"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="e.g., 2500"
            className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        {success && <p className="text-green-400 text-sm">{success}</p>}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          Log Activity
        </button>
      </form>
    </div>
  );
};

export default LogActivityForm;
