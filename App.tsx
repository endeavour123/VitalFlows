
import React, { useState } from 'react';
import { View, DailyStats, FoodEntry, Workout, MoodType, Goal } from './types.ts';
import { Icons } from './constants.tsx';
import Dashboard from './components/Dashboard.tsx';
import FitnessPlanner from './components/FitnessPlanner.tsx';
import NutritionTracker from './components/NutritionTracker.tsx';
import MoodTracker from './components/MoodTracker.tsx';
import Settings from './components/Settings.tsx';
import SummaryAnalysis from './components/SummaryAnalysis.tsx';

const INITIAL_STATS: DailyStats = {
  steps: 8421,
  stepGoal: 10000,
  waterIntake: 1500,
  waterGoal: 2000,
  mood: MoodType.GOOD,
  caloriesBurned: 450,
  calorieGoal: 2200
};

const INITIAL_GOAL: Goal = {
  type: 'Weight Loss',
  targetValue: 75,
  currentValue: 82,
  unit: 'kg',
  startDate: new Date().toISOString().split('T')[0],
  targetDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
};

const INITIAL_WORKOUTS: Workout[] = [
  { id: '1', title: 'High Intensity Cardio', duration: 45, type: 'cardio', completed: true, scheduledTime: '07:30 AM' },
  { id: '2', title: 'Upper Body Strength', duration: 60, type: 'strength', completed: false, scheduledTime: '05:00 PM' },
  { id: '3', title: 'Power Yoga Flow', duration: 30, type: 'yoga', completed: false, scheduledTime: '08:00 PM' },
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [stats, setStats] = useState<DailyStats>(INITIAL_STATS);
  const [goal, setGoal] = useState<Goal>(INITIAL_GOAL);
  const [meals, setMeals] = useState<FoodEntry[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>(INITIAL_WORKOUTS);

  const toggleWorkout = (id: string) => {
    setWorkouts(prev => prev.map(w => w.id === id ? { ...w, completed: !w.completed } : w));
  };

  const addMeal = (entry: FoodEntry) => {
    setMeals(prev => [...prev, entry]);
  };

  const selectMood = (mood: MoodType) => {
    setStats(prev => ({ ...prev, mood }));
  };

  const updateGoal = (newGoal: Goal) => {
    setGoal(newGoal);
  };

  const updateDailyGoals = (stepGoal: number, calorieGoal: number) => {
    setStats(prev => ({ ...prev, stepGoal, calorieGoal }));
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard': return <Dashboard stats={stats} meals={meals} goal={goal} onOpenSettings={() => setActiveView('settings')} />;
      case 'fitness': return <FitnessPlanner workouts={workouts} onToggleWorkout={toggleWorkout} />;
      case 'nutrition': return <NutritionTracker entries={meals} onAddEntry={addMeal} />;
      case 'mood': return <MoodTracker currentMood={stats.mood} onSelectMood={selectMood} stats={stats} meals={meals} workouts={workouts} />;
      case 'insights': return <SummaryAnalysis stats={stats} meals={meals} workouts={workouts} />;
      case 'settings': return <Settings currentGoal={goal} currentStats={stats} onUpdateGoal={updateGoal} onUpdateDailyGoals={updateDailyGoals} onBack={() => setActiveView('dashboard')} />;
      default: return <Dashboard stats={stats} meals={meals} goal={goal} onOpenSettings={() => setActiveView('settings')} />;
    }
  };

  const NavItem = ({ view, label, icon: Icon, colorClass }: { view: View, label: string, icon: any, colorClass: string }) => (
    <button 
      onClick={() => setActiveView(view)}
      className={`group w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
        activeView === view 
          ? `bg-white shadow-lg shadow-slate-200 ring-1 ring-slate-100 ${colorClass}` 
          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-900'
      }`}
    >
      <Icon />
      <span className="font-bold text-sm tracking-tight">{label}</span>
      {activeView === view && (
        <div className={`ml-auto w-1.5 h-6 rounded-full ${colorClass.split(' ')[1].replace('bg-', 'bg-opacity-100 bg-')}`}></div>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#fcfdfe] flex flex-col md:flex-row antialiased">
      {/* Sidebar - Professional Web Navigation */}
      <aside className="hidden md:flex w-80 flex-col bg-slate-50/50 border-r border-slate-200 h-screen sticky top-0 px-8 py-10 z-30">
        <div className="flex items-center gap-4 mb-14">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-200 transition-transform hover:rotate-3">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          </div>
          <div>
            <span className="text-2xl font-black tracking-tighter text-slate-900 block leading-none">VITALITY</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Habit Engine</span>
          </div>
        </div>

        <nav className="space-y-3 flex-1">
          <NavItem view="dashboard" label="Overview" icon={Icons.Dashboard} colorClass="text-indigo-600 bg-indigo-50" />
          <NavItem view="fitness" label="Training" icon={Icons.Fitness} colorClass="text-sky-600 bg-sky-50" />
          <NavItem view="nutrition" label="Fuel Journal" icon={Icons.Nutrition} colorClass="text-emerald-600 bg-emerald-50" />
          <NavItem view="insights" label="Habit Analysis" icon={Icons.Insights} colorClass="text-amber-600 bg-amber-50" />
          <NavItem view="mood" label="Mental Wellness" icon={Icons.Mood} colorClass="text-rose-600 bg-rose-50" />
        </nav>

        <div className="mt-auto space-y-4">
          <div className="bg-indigo-600 rounded-[2rem] p-6 text-white overflow-hidden relative group">
             <div className="relative z-10">
               <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Pro Account</span>
               <div className="text-sm font-bold mt-1">Unlock 12-Week AI Coaching</div>
             </div>
             <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
          </div>
          <button 
            onClick={() => setActiveView('settings')}
            className="w-full flex items-center gap-4 px-5 py-4 text-slate-400 hover:text-slate-900 transition-all rounded-2xl hover:bg-slate-100"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12.22 2h-.44a2 2 0 00-2 2v.18a2 2 0 01-1 1.73l-.43.25a2 2 0 01-2 0l-.15-.08a2 2 0 00-2.73.73l-.22.38a2 2 0 00.73 2.73l.15.1a2 2 0 011 1.72v.51a2 2 0 01-1 1.74l-.15.09a2 2 0 00-.73 2.73l.22.38a2 2 0 002.73.73l.15-.08a2 2 0 012 0l.43.25a2 2 0 011 1.73V20a2 2 0 002 2h.44a2 2 0 002-2v-.18a2 2 0 011-1.73l.43-.25a2 2 0 012 0l.15.08a2 2 0 002.73-.73l.22-.39a2 2 0 00-.73-2.73l-.15-.08a2 2 0 01-1-1.74v-.5a2 2 0 011-1.74l.15-.09a2 2 0 00.73-2.73l-.22-.38a2 2 0 00-2.73-.73l-.15.08a2 2 0 01-2 0l-.43-.25a2 2 0 01-1-1.73V4a2 2 0 00-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
            <span className="font-bold text-sm tracking-tight">System Configuration</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-6 md:p-14 lg:p-20 overflow-y-auto no-scrollbar">
        <div className="max-w-[1400px] mx-auto">
          {renderView()}
        </div>
      </main>

      {/* Navigation Bar - Mobile Responsive Fallback */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 z-50 pointer-events-none">
        <nav className="bg-white/95 backdrop-blur-2xl border border-slate-200/50 rounded-[2.5rem] p-2 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.1)] pointer-events-auto">
          <button onClick={() => setActiveView('dashboard')} className={`flex-1 py-4 flex flex-col items-center justify-center rounded-3xl transition-all ${activeView === 'dashboard' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400'}`}><Icons.Dashboard /><span className="text-[9px] font-bold mt-1">Home</span></button>
          <button onClick={() => setActiveView('fitness')} className={`flex-1 py-4 flex flex-col items-center justify-center rounded-3xl transition-all ${activeView === 'fitness' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400'}`}><Icons.Fitness /><span className="text-[9px] font-bold mt-1">Gym</span></button>
          <button onClick={() => setActiveView('nutrition')} className={`flex-1 py-4 flex flex-col items-center justify-center rounded-3xl transition-all ${activeView === 'nutrition' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400'}`}><Icons.Nutrition /><span className="text-[9px] font-bold mt-1">Food</span></button>
          <button onClick={() => setActiveView('insights')} className={`flex-1 py-4 flex flex-col items-center justify-center rounded-3xl transition-all ${activeView === 'insights' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400'}`}><Icons.Insights /><span className="text-[9px] font-bold mt-1">Analysis</span></button>
          <button onClick={() => setActiveView('mood')} className={`flex-1 py-4 flex flex-col items-center justify-center rounded-3xl transition-all ${activeView === 'mood' ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' : 'text-slate-400'}`}><Icons.Mood /><span className="text-[9px] font-bold mt-1">Mind</span></button>
        </nav>
      </div>
    </div>
  );
};

export default App;
