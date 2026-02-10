
import React, { useState } from 'react';
import { Goal, DailyStats } from '../types.ts';

interface SettingsProps {
  currentGoal: Goal;
  currentStats: DailyStats;
  onUpdateGoal: (goal: Goal) => void;
  onUpdateDailyGoals: (stepGoal: number, calorieGoal: number) => void;
  onBack: () => void;
}

const Settings: React.FC<SettingsProps> = ({ currentGoal, currentStats, onUpdateGoal, onUpdateDailyGoals, onBack }) => {
  const [goal, setGoal] = useState<Goal>(currentGoal);
  const [stepGoal, setStepGoal] = useState(currentStats.stepGoal);
  const [calorieGoal, setCalorieGoal] = useState(currentStats.calorieGoal);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateGoal(goal);
    onUpdateDailyGoals(stepGoal, calorieGoal);
    onBack();
  };

  return (
    <div className="space-y-6 pb-32 animate-in slide-in-from-bottom duration-300">
      <header className="flex justify-between items-center pt-2">
        <button onClick={onBack} className="text-slate-500 p-2 -ml-2 hover:bg-slate-100 rounded-full transition-colors">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <h1 className="text-xl font-bold text-slate-900">Personalize Goals</h1>
        <div className="w-8" />
      </header>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Weight Journey Section */}
        <section>
          <h2 className="text-xs font-black text-indigo-500 uppercase tracking-[0.2em] mb-4">Weight Journey</h2>
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Goal Type</label>
              <select 
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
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
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Target ({goal.unit})</label>
                <input 
                  type="number"
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={goal.targetValue}
                  onChange={e => setGoal({...goal, targetValue: Number(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Target Date</label>
                <input 
                  type="date"
                  className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={goal.targetDate}
                  onChange={e => setGoal({...goal, targetDate: e.target.value})}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Daily Habits Section */}
        <section>
          <h2 className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-4">Daily Habits</h2>
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Step Goal</label>
              <input 
                type="number"
                step="500"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                value={stepGoal}
                onChange={e => setStepGoal(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Calorie Limit (kcal)</label>
              <input 
                type="number"
                step="50"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                value={calorieGoal}
                onChange={e => setCalorieGoal(Number(e.target.value))}
              />
            </div>
          </div>
        </section>

        <button 
          type="submit"
          className="w-full bg-indigo-600 text-white py-5 rounded-[2rem] font-bold shadow-xl shadow-indigo-100 active:scale-[0.98] transition-all hover:bg-indigo-700"
        >
          Save All Changes
        </button>
      </form>
    </div>
  );
};

export default Settings;
