
import React, { useState } from 'react';
import { Workout } from '../types';
import { Icons, COLORS } from '../constants';

interface FitnessPlannerProps {
  workouts: Workout[];
  onToggleWorkout: (id: string) => void;
}

const FitnessPlanner: React.FC<FitnessPlannerProps> = ({ workouts, onToggleWorkout }) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const filteredWorkouts = workouts.filter(w => {
    if (filter === 'pending') return !w.completed;
    if (filter === 'completed') return w.completed;
    return true;
  });

  return (
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-end pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Training</h1>
          <p className="text-slate-500 text-sm">Your weekly exercise schedule</p>
        </div>
        <button className="bg-slate-900 text-white p-3 rounded-2xl shadow-lg transition-all active:scale-95">
          <Icons.Plus />
        </button>
      </header>

      {/* Days Scroller */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
          <button 
            key={day} 
            className={`flex flex-col items-center justify-center min-w-[56px] h-20 rounded-2xl border ${i === 2 ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-100' : 'bg-white text-slate-600 border-slate-100'}`}
          >
            <span className="text-[10px] font-bold uppercase tracking-tight mb-1">{day}</span>
            <span className="text-lg font-bold">{10 + i}</span>
          </button>
        ))}
      </div>

      <div className="flex bg-slate-100 p-1 rounded-2xl gap-1">
        {(['all', 'pending', 'completed'] as const).map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-1 py-2 text-xs font-bold capitalize rounded-xl transition-all ${filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredWorkouts.map(workout => (
          <div 
            key={workout.id} 
            className={`bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 transition-all ${workout.completed ? 'opacity-60 grayscale-[0.5]' : ''}`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
              workout.type === 'cardio' ? 'bg-rose-50 text-rose-500' : 
              workout.type === 'strength' ? 'bg-indigo-50 text-indigo-500' : 
              'bg-emerald-50 text-emerald-500'
            }`}>
              <Icons.Fitness />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-800">{workout.title}</h4>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                  {workout.duration} min
                </span>
                <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                  {workout.scheduledTime}
                </span>
              </div>
            </div>
            <button 
              onClick={() => onToggleWorkout(workout.id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${workout.completed ? 'bg-emerald-500 text-white' : 'border-2 border-slate-100 text-slate-100'}`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M20 6L9 17l-5-5"/></svg>
            </button>
          </div>
        ))}

        {filteredWorkouts.length === 0 && (
          <div className="text-center py-10 text-slate-400 text-sm italic">
            No workouts found in this category
          </div>
        )}
      </div>

      <div className="bg-sky-500 p-6 rounded-3xl text-white shadow-xl shadow-sky-100 relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="font-bold text-lg">Next Goal: Marathon 10K</h4>
          <p className="text-sky-100 text-xs mt-1">You're 75% there! Just 2 more long runs left.</p>
          <button className="bg-white text-sky-600 font-bold text-xs px-4 py-2 rounded-xl mt-4 shadow-sm transition-all active:scale-95">
            View Training Plan
          </button>
        </div>
        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-sky-400/30 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
};

export default FitnessPlanner;
