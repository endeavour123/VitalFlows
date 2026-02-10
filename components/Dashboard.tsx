
import React from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, PieChart, Pie, Cell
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
  const weightProgress = 65; 

  const moodInfo = stats.mood ? MOOD_EMOJIS[stats.mood] : null;

  const progressTrendData = [
    { day: 'M', val: 83.2 },
    { day: 'T', val: 82.9 },
    { day: 'W', val: 82.8 },
    { day: 'T', val: 82.4 },
    { day: 'F', val: 82.5 },
    { day: 'S', val: 82.2 },
    { day: 'S', val: 82.0 },
  ];

  const daysLeft = Math.ceil((new Date(goal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  const macroData = [
    { name: 'Protein', value: 142, color: '#0ea5e9' },
    { name: 'Carbs', value: 210, color: '#6366f1' },
    { name: 'Fats', value: 58, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-1000">
      <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-3">Hi, Alex!</h1>
          <p className="text-slate-500 font-semibold text-lg">Your momentum is <span className="text-indigo-600">peak elite</span> today. 14 days streak!</p>
        </div>
        <div className="flex gap-4">
          <button onClick={onOpenSettings} className="bg-white px-6 py-3 rounded-2xl border border-slate-200 font-bold text-sm shadow-sm hover:shadow-md transition-all">
            Edit Targets
          </button>
          <div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-2xl font-bold text-xs border border-emerald-100 flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            SYSTEM ONLINE
          </div>
        </div>
      </header>

      {/* Hero Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-indigo-600 rounded-[3.5rem] p-12 text-white shadow-2xl shadow-indigo-100 relative overflow-hidden flex flex-col justify-between min-h-[460px]">
          <div className="relative z-10 flex justify-between items-start">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-200">Current Objective</span>
              <h2 className="text-6xl font-black mt-3 tracking-tighter">{goal.type}</h2>
              <div className="mt-6 inline-flex bg-white/10 backdrop-blur-xl px-6 py-2 rounded-full border border-white/10">
                <span className="text-xs font-bold tracking-widest uppercase">{daysLeft} days remaining</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-black">{goal.currentValue}<span className="text-xl opacity-50 font-medium ml-1">{goal.unit}</span></div>
              <div className="text-xs font-bold text-indigo-200 uppercase tracking-widest mt-2">Target: {goal.targetValue} {goal.unit}</div>
            </div>
          </div>

          <div className="mt-8 h-32 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressTrendData}>
                <defs>
                  <linearGradient id="colorHero" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="val" stroke="#fff" strokeWidth={5} fill="url(#colorHero)" animationDuration={2000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="relative z-10">
            <div className="flex justify-between items-end mb-4">
              <span className="text-4xl font-black">{weightProgress}%</span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-60">Consistency: High</span>
            </div>
            <div className="h-4 bg-indigo-900/30 rounded-full p-1 backdrop-blur-md">
              <div className="h-full bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-all duration-1000" style={{ width: `${weightProgress}%` }}></div>
            </div>
          </div>
          
          <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-80 h-80 bg-indigo-400/20 rounded-full blur-[80px]"></div>
        </div>

        <div className="space-y-8">
           <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all">
              <div className="flex justify-between items-start">
                 <div className="w-14 h-14 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Movement</span>
                    <div className="text-5xl font-black text-slate-900 tracking-tighter mt-1">{stats.steps.toLocaleString()}</div>
                 </div>
              </div>
              <div className="mt-10">
                <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                   <div className="h-full bg-sky-500 rounded-full" style={{ width: `${stepPercentage}%` }}></div>
                </div>
              </div>
           </div>

           <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl flex flex-col justify-between group hover:scale-[1.02] transition-all">
              <div className="flex justify-between items-start">
                 <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center border border-white/10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 2L3 6v15a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/></svg>
                 </div>
                 <div className="text-right">
                    <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Fuel Intake</span>
                    <div className="text-5xl font-black tracking-tighter mt-1">{totalCalories}</div>
                 </div>
              </div>
              <div className="mt-10">
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                   <div className={`h-full rounded-full ${caloriePercentage > 100 ? 'bg-rose-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min(caloriePercentage, 100)}%` }}></div>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Metrics Row */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex flex-col justify-center gap-6">
           <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Mind State</span>
           <div className="flex items-center gap-5">
             <div className={`w-20 h-20 rounded-3xl flex items-center justify-center text-5xl ${moodInfo?.color}`}>
               {moodInfo?.emoji || '🤩'}
             </div>
             <div>
               <div className="font-black text-slate-900 text-2xl tracking-tighter">{moodInfo?.label || 'Peak'}</div>
               <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Daily Mood</span>
             </div>
           </div>
        </div>

        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm">
           <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Hydration Balance</span>
           <div className="mt-6 flex items-baseline gap-2">
              <span className="text-5xl font-black text-slate-900">{stats.waterIntake}</span>
              <span className="text-xs text-slate-400 font-bold tracking-widest">/ {stats.waterGoal}ML</span>
           </div>
           <div className="flex gap-2 mt-8">
             {[...Array(8)].map((_, i) => (
               <div key={i} className={`h-3 flex-1 rounded-full transition-all ${i < (stats.waterIntake / 250) ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-slate-100'}`} />
             ))}
           </div>
        </div>

        <div className="lg:col-span-2 bg-white p-8 rounded-[3rem] border border-slate-100 shadow-sm flex items-center justify-between">
           <div className="space-y-6">
             <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Macro Optimization</span>
             <div className="flex gap-10">
               {macroData.map(m => (
                 <div key={m.name}>
                   <div className="flex items-center gap-2 mb-2">
                     <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: m.color }}></div>
                     <span className="text-[10px] font-black text-slate-400 uppercase">{m.name}</span>
                   </div>
                   <div className="text-3xl font-black text-slate-800">{m.value}g</div>
                 </div>
               ))}
             </div>
           </div>
           <div className="hidden sm:block w-32 h-32">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie data={macroData} innerRadius={35} outerRadius={50} paddingAngle={5} dataKey="value" stroke="none">
                   {macroData.map((e, i) => <Cell key={i} fill={e.color} />)}
                 </Pie>
               </PieChart>
             </ResponsiveContainer>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
