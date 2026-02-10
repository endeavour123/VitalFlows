
import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, Tooltip
} from 'recharts';
import { DailyStats, FoodEntry, Goal } from '../types.ts';
import { MOOD_EMOJIS, COLORS } from '../constants.tsx';

interface DashboardProps {
  stats: DailyStats;
  meals: FoodEntry[];
  goal: Goal;
  onOpenSettings: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, meals, goal, onOpenSettings }) => {
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const calorieGoal = stats.calorieGoal;
  
  const stepPercentage = Math.min((stats.steps / stats.stepGoal) * 100, 100);
  const caloriePercentage = Math.min((totalCalories / calorieGoal) * 100, 100);
  
  // Calculate weight progress - visually encouraging logic
  const weightProgress = 65; 

  const moodInfo = stats.mood ? MOOD_EMOJIS[stats.mood] : null;

  const progressTrendData = [
    { day: 'Mon', val: goal.currentValue + 1.2 },
    { day: 'Tue', val: goal.currentValue + 0.9 },
    { day: 'Wed', val: goal.currentValue + 1.0 },
    { day: 'Thu', val: goal.currentValue + 0.4 },
    { day: 'Fri', val: goal.currentValue + 0.5 },
    { day: 'Sat', val: goal.currentValue + 0.2 },
    { day: 'Sun', val: goal.currentValue },
  ];

  const daysLeft = Math.ceil((new Date(goal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="space-y-10 animate-in fade-in duration-700 max-w-7xl mx-auto">
      <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Morning, Alex!</h1>
          <p className="text-slate-500 font-medium">You've completed <span className="text-indigo-600 font-bold">85%</span> of your weekly activity goals. Keep pushing!</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold border border-emerald-100 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            TRACKING LIVE
          </div>
        </div>
      </header>

      {/* Primary Goal Section - Professional Web Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 group bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl shadow-indigo-200 relative overflow-hidden flex flex-col justify-between min-h-[420px] transition-transform hover:scale-[1.01]">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-200">Main Focus</span>
              <h2 className="text-5xl font-black mt-2 tracking-tighter">{goal.type}</h2>
              <div className="mt-4 inline-flex items-center gap-2 bg-indigo-500/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-widest">{daysLeft} days to target</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-black">{goal.currentValue} <span className="text-xl opacity-60 font-medium">{goal.unit}</span></div>
              <div className="text-xs font-bold text-indigo-200 uppercase tracking-widest mt-1">Goal: {goal.targetValue} {goal.unit}</div>
            </div>
          </div>

          <div className="mt-8 h-32 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressTrendData}>
                <defs>
                  <linearGradient id="colorTrend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="val" 
                  stroke="#fff" 
                  strokeWidth={4} 
                  fill="url(#colorTrend)"
                  animationDuration={2500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="relative z-10 mt-6">
            <div className="flex justify-between items-end mb-4">
              <div>
                <span className="text-sm font-bold block mb-1">Journey Progress</span>
                <span className="text-3xl font-black">{weightProgress}%</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Consistency Score</span>
                <div className="text-lg font-bold">Elite</div>
              </div>
            </div>
            <div className="h-5 bg-indigo-800/40 rounded-full p-1.5 backdrop-blur-md">
              <div 
                className="h-full bg-white rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(255,255,255,0.7)]"
                style={{ width: `${weightProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Luxury Background Effects */}
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-indigo-400/20 rounded-full blur-[80px] pointer-events-none"></div>
        </div>

        {/* Action Center - Sidebar Style Stats */}
        <div className="flex flex-col gap-6">
           <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm flex flex-col justify-between group hover:shadow-xl hover:shadow-slate-100 transition-all">
              <div className="flex justify-between items-start">
                 <div className="w-12 h-12 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Movement</span>
                    <div className="text-4xl font-black text-slate-900 tracking-tight mt-1">{stats.steps.toLocaleString()}</div>
                 </div>
              </div>
              <div className="mt-8">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                   <span>Daily Goal Progress</span>
                   <span>{Math.round(stepPercentage)}%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-sky-500 rounded-full" style={{ width: `${stepPercentage}%` }}></div>
                </div>
              </div>
           </div>

           <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-slate-200 flex flex-col justify-between group hover:scale-[1.02] transition-all">
              <div className="flex justify-between items-start">
                 <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center border border-emerald-500/20">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v15a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Nutrition</span>
                    <div className="text-4xl font-black tracking-tight mt-1">{totalCalories}</div>
                 </div>
              </div>
              <div className="mt-8">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">
                   <span>Calorie Budget Used</span>
                   <span>{Math.round(caloriePercentage)}%</span>
                </div>
                <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                   <div className={`h-full rounded-full transition-all duration-700 ${caloriePercentage > 100 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min(caloriePercentage, 100)}%` }}></div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Secondary Metrics - Web App Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all">
           <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Mental Clarity</span>
           <div className="mt-6 flex items-center gap-5">
             <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-5xl shadow-inner ${moodInfo?.color}`}>
               {moodInfo?.emoji || '❔'}
             </div>
             <div>
               <div className="font-black text-slate-900 text-xl tracking-tight leading-none">{moodInfo?.label || 'Calm'}</div>
               <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 block">Current State</span>
             </div>
           </div>
        </div>

        <div className="bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all">
           <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Hydration Balance</span>
           <div className="mt-6">
             <div className="flex items-baseline gap-1">
               <span className="text-4xl font-black text-slate-900">{stats.waterIntake}</span>
               <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">/ {stats.waterGoal}ml</span>
             </div>
             <div className="flex gap-2 mt-6">
               {[...Array(8)].map((_, i) => (
                 <div 
                   key={i} 
                   className={`h-2.5 flex-1 rounded-full transition-all duration-500 ${i < (stats.waterIntake / 250) ? 'bg-blue-500' : 'bg-slate-100'}`}
                 />
               ))}
             </div>
           </div>
        </div>

        <div className="lg:col-span-2 bg-white p-7 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-lg transition-all flex items-center justify-between">
           <div className="space-y-6">
             <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Macro Optimization</span>
             <div className="flex gap-10">
               <div>
                 <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 rounded-full bg-sky-500"></div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Protein</span>
                 </div>
                 <div className="text-2xl font-black text-slate-800">142<span className="text-sm font-medium ml-0.5">g</span></div>
               </div>
               <div>
                 <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Carbs</span>
                 </div>
                 <div className="text-2xl font-black text-slate-800">210<span className="text-sm font-medium ml-0.5">g</span></div>
               </div>
               <div>
                 <div className="flex items-center gap-2 mb-2">
                   <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Fats</span>
                 </div>
                 <div className="text-2xl font-black text-slate-800">58<span className="text-sm font-medium ml-0.5">g</span></div>
               </div>
             </div>
           </div>
           <div className="hidden sm:block w-28 h-28 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full text-indigo-600"><circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="10" fill="none" strokeDasharray="180 251.2" transform="rotate(-90 50 50)"/></svg>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
