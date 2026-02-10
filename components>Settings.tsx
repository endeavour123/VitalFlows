
import React, { useState } from 'react';
import { Goal } from '../types';

interface SettingsProps {
  currentGoal: Goal;
  onUpdateGoal: (goal: Goal) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ currentGoal, onUpdateGoal, onBack }) => {
  const [goal, setGoal] = useState<Goal>(currentGoal);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGoal(goal);
    onBack();
  };

  return (
    <div className="space-y-6 pb-24 animate-in slide-in-from-bottom duration-300">
      <header className="flex justify-between items-center pt-2">
        <button onClick={onBack} className="text-slate-500 p-2 -ml-2">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <h1 className="text-xl font-bold text-slate-900">Personal Goals</h1>
        <div className="w-8" />
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Goal Type</label>
            <select 
              className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium"
              value={goal.type}
              onChange={e => setGoal({...goal, type: e.target.value as any})}
            >
              <option>Weight Loss</option>
              <option>Muscle Gain</option>
              <option>Endurance</option>
              <option>Maintenance</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Current Value</label>
              <input 
                type="number"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium"
                value={goal.currentValue}
                onChange={e => setGoal({...goal, currentValue: Number(e.target.value)})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Target Value</label>
              <input 
                type="number"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium"
                value={goal.targetValue}
                onChange={e => setGoal({...goal, targetValue: Number(e.target.value)})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Target Date</label>
            <input 
              type="date"
              className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-medium"
              value={goal.targetDate}
              onChange={e => setGoal({...goal, targetDate: e.target.value})}
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 active:scale-95 transition-all"
        >
          Update My Plan
        </button>
      </form>
    </div>
  );
};

export default Settings;
