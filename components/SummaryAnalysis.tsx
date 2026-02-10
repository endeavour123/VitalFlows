
import React, { useState, useEffect } from 'react';
import { DailyStats, FoodEntry, Workout } from '../types.ts';
import { getHabitSummary } from '../services/geminiService.ts';

interface SummaryAnalysisProps {
  stats: DailyStats;
  meals: FoodEntry[];
  workouts: Workout[];
}

const SummaryAnalysis: React.FC<SummaryAnalysisProps> = ({ stats, meals, workouts }) => {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchSummary = async () => {
      setIsLoading(true);
      const res = await getHabitSummary(stats, meals, workouts);
      setSummary(res);
      setIsLoading(false);
    };
    fetchSummary();
  }, [stats, meals, workouts]);

  const totalCals = meals.reduce((s, m) => s + m.calories, 0);
  const completedWorkouts = workouts.filter(w => w.completed).length;

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500">
      <header className="flex justify-between items-end pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Health Insights</h1>
          <p className="text-slate-500 text-sm">Bird's eye view of your habits</p>
        </div>
      </header>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Movement</span>
          <div className="text-lg font-bold text-sky-500 mt-1">{stats.steps}</div>
          <span className="text-[10px] text-slate-500">steps</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Fuel</span>
          <div className="text-lg font-bold text-emerald-500 mt-1">{totalCals}</div>
          <span className="text-[10px] text-slate-500">kcal</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Effort</span>
          <div className="text-lg font-bold text-indigo-500 mt-1">{completedWorkouts}</div>
          <span className="text-[10px] text-slate-500">sessions</span>
        </div>
      </div>

      {/* AI Summary Card */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
           <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
           </div>
        </div>
        
        <h2 className="text-xl font-bold text-slate-800 mb-6">Habit & Mind Correlation</h2>
        
        {isLoading ? (
          <div className="space-y-4">
            <div className="h-4 bg-slate-100 rounded-full w-3/4 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded-full w-full animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded-full w-5/6 animate-pulse"></div>
            <div className="h-4 bg-slate-100 rounded-full w-1/2 animate-pulse"></div>
          </div>
        ) : (
          <div className="prose prose-slate prose-sm max-w-none">
            <div className="whitespace-pre-wrap text-slate-600 leading-relaxed font-medium">
              {summary}
            </div>
          </div>
        )}
      </div>

      {/* Impact Chart (Simplified Visualization) */}
      <div className="bg-slate-900 p-6 rounded-[2rem] text-white">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Focus Score</h3>
        <div className="flex items-end gap-2 h-24">
          {[40, 70, 45, 90, 65, 80, 85].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className={`w-full rounded-t-lg transition-all duration-1000 ${i === 6 ? 'bg-indigo-400' : 'bg-slate-700'}`} 
                style={{ height: `${h}%` }}
              ></div>
              <span className="text-[8px] font-bold text-slate-500">{['M','T','W','T','F','S','S'][i]}</span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-slate-400 mt-4 text-center">Your cognitive focus is trending up this week!</p>
      </div>
    </div>
  );
};

export default SummaryAnalysis;
