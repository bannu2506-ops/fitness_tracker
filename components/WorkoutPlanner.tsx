
import React, { useState } from 'react';
import type { WorkoutPlan } from '../types';
import { getWorkoutPlan } from '../services/geminiService';
import Spinner from './Spinner';

const WorkoutPlanner: React.FC = () => {
  const [goal, setGoal] = useState('build muscle');
  const [fitnessLevel, setFitnessLevel] = useState('intermediate');
  const [daysPerWeek, setDaysPerWeek] = useState(3);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    setError(null);
    setWorkoutPlan(null);
    try {
      const plan = await getWorkoutPlan(goal, fitnessLevel, daysPerWeek);
      setWorkoutPlan(plan);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-gray-800 p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-4">AI Workout Planner</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <label htmlFor="goal" className="block text-sm font-medium text-gray-300 mb-1">Your Goal</label>
          <select id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="build muscle">Build Muscle</option>
            <option value="lose weight">Lose Weight</option>
            <option value="improve cardio">Improve Cardio</option>
            <option value="increase strength">Increase Strength</option>
            <option value="general fitness">General Fitness</option>
          </select>
        </div>
        <div>
          <label htmlFor="level" className="block text-sm font-medium text-gray-300 mb-1">Fitness Level</label>
          <select id="level" value={fitnessLevel} onChange={(e) => setFitnessLevel(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div>
           <label htmlFor="days" className="block text-sm font-medium text-gray-300 mb-1">Days/Week</label>
           <select id="days" value={daysPerWeek} onChange={(e) => setDaysPerWeek(Number(e.target.value))} className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>
        </div>
        <div className="flex items-end">
          <button
            onClick={handleGeneratePlan}
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating...' : 'Get Plan'}
          </button>
        </div>
      </div>

      {isLoading && <div className="flex justify-center items-center h-40"><Spinner /></div>}
      {error && <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-md">{error}</div>}
      {workoutPlan && (
        <div className="space-y-6">
          <h3 className="text-xl font-semibold text-white">Your Personalized Workout Plan:</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {workoutPlan.map((day, index) => (
              <div key={index} className="bg-gray-700/50 p-4 rounded-lg">
                <h4 className="font-bold text-lg text-indigo-400">{day.day}: <span className="text-white">{day.focus}</span></h4>
                <ul className="mt-2 space-y-2">
                  {day.exercises.map((exercise, exIndex) => (
                    <li key={exIndex} className="text-sm text-gray-200 border-b border-gray-600 pb-1">
                      <strong className="font-medium text-white">{exercise.name}:</strong> {exercise.sets} sets of {exercise.reps} reps
                      {exercise.notes && <p className="text-xs text-gray-400 italic mt-1">Note: {exercise.notes}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkoutPlanner;
