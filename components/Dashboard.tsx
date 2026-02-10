
import React from 'react';
import { 
  Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Label, AreaChart, Area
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
  
  // Calculate weight progress
  const weightDiff = Math.abs(goal.startDate === goal.targetDate ? 0 : goal.currentValue - goal.targetValue);
  const weightProgress = 65; // Mocking progress for visual effect if we don't have start value tracking

  const macroData = [
    { name: 'Protein', value: meals.reduce((s, m) => s + m.protein, 0), color: COLORS.primary },
    { name: 'Carbs', value: meals.reduce((s, m) => s + m.carbs, 0), color: COLORS.secondary },
    { name: 'Fat', value: meals.reduce((s, m) => s + m.fat, 0), color: COLORS.accent },
  ];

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
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-center pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Hi, Alex!</h1>
          <p className="text-slate-500 text-sm">Crushing your goals today</p>
        </div>
        <button 
          onClick={onOpenSettings}
          className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden ring-2 ring-white shadow-sm transition-transform active:scale-90"
        >
          <img src="https://picsum.photos/seed/alex/100/100" alt="Profile" />
        </button>
      </header>

      {/* Main Weight Goal Progress Card */}
      <div className="bg-indigo-600 p-6 rounded-[2.5rem] shadow-xl shadow-indigo-100 text-white overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest">Main Weight Goal</span>
              <h3 className="text-2xl font-bold">{goal.type}</h3>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold">{goal.currentValue} / {goal.targetValue} {goal.unit}</span>
              <p className="text-[10px] text-indigo-200 font-medium uppercase">{daysLeft} days to target</p>
            </div>
          </div>
          
          <div className="h-24 -mx-4 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressTrendData}>
                <Area 
                  type="monotone" 
                  dataKey="val" 
                  stroke="#fff" 
                  strokeWidth={2}
                  fillOpacity={0.2} 
                  fill="#fff" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="relative h-3 bg-indigo-800/50 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-white transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              style={{ width: `${weightProgress}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-[10px] font-bold">
            <span className="text-indigo-200">START</span>
            <span>{weightProgress}% OF JOURNEY COMPLETE</span>
            <span className="text-indigo-200">GOAL</span>
          </div>
        </div>
        <div className="absolute top-[-10%] right-[-10%] w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Daily Progress Section */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
               <span className="text-xs font-semibold text-sky-500 uppercase tracking-wider">Daily Steps</span>
               <span className="text-[10px] font-bold text-slate-400">{Math.round(stepPercentage)}%</span>
            </div>
            <div className="text-2xl font-bold mt-1">{stats.steps.toLocaleString()}</div>
            <div className="text-xs text-slate-400 mt-0.5">Target: {stats.stepGoal.toLocaleString()}</div>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full mt-4 overflow-hidden">
            <div 
              className="bg-sky-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${stepPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start">
               <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">Calories</span>
               <span className="text-[10px] font-bold text-slate-400">{Math.round(caloriePercentage)}%</span>
            </div>
            <div className="text-2xl font-bold mt-1">{totalCalories}</div>
            <div className="text-xs text-slate-400 mt-0.5">Target: {calorieGoal} kcal</div>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full mt-4 overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${caloriePercentage > 100 ? 'bg-rose-500' : 'bg-emerald-500'}`}
              style={{ width: `${Math.min(caloriePercentage, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Mood & Water */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
           <span className="text-xs font-semibold text-rose-500 uppercase tracking-wider">Current Mood</span>
           <div className="mt-3 flex items-center gap-3">
             <span className="text-3xl">{moodInfo?.emoji || '❔'}</span>
             <span className="font-semibold text-slate-700">{moodInfo?.label || 'Not set'}</span>
           </div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
           <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider">Hydration</span>
           <div className="mt-3 flex items-baseline gap-1">
             <span className="text-2xl font-bold">{stats.waterIntake}</span>
             <span className="text-xs text-slate-400 font-medium">/ {stats.waterGoal}ml</span>
           </div>
           <div className="flex gap-1 mt-2">
             {[...Array(8)].map((_, i) => (
               <div 
                 key={i} 
                 className={`h-1.5 flex-1 rounded-full ${i < (stats.waterIntake / 250) ? 'bg-blue-400' : 'bg-slate-100'}`}
               />
             ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
