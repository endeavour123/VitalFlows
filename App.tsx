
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

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col relative bg-slate-50 overflow-hidden">
      {/* Scrollable Content */}
      <main className="flex-1 px-4 pt-4 overflow-y-auto no-scrollbar pb-32">
        {renderView()}
      </main>

      {/* Navigation Bar */}
      {activeView !== 'settings' && (
        <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
          <nav className="max-w-[calc(100vw-2rem)] mx-auto bg-white/90 backdrop-blur-xl border border-slate-200/50 rounded-[2rem] p-1.5 flex items-center justify-between shadow-2xl pointer-events-auto">
            <button 
              onClick={() => setActiveView('dashboard')}
              className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all ${activeView === 'dashboard' ? 'text-indigo-500 bg-indigo-50' : 'text-slate-400'}`}
            >
              <Icons.Dashboard />
              <span className="text-[9px] font-bold mt-1">Today</span>
            </button>
            <button 
              onClick={() => setActiveView('fitness')}
              className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all ${activeView === 'fitness' ? 'text-indigo-500 bg-indigo-50' : 'text-slate-400'}`}
            >
              <Icons.Fitness />
              <span className="text-[9px] font-bold mt-1">Gym</span>
            </button>
            <button 
              onClick={() => setActiveView('nutrition')}
              className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all ${activeView === 'nutrition' ? 'text-emerald-500 bg-emerald-50' : 'text-slate-400'}`}
            >
              <Icons.Nutrition />
              <span className="text-[9px] font-bold mt-1">Food</span>
            </button>
            <button 
              onClick={() => setActiveView('insights')}
              className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all ${activeView === 'insights' ? 'text-amber-500 bg-amber-50' : 'text-slate-400'}`}
            >
              <Icons.Insights />
              <span className="text-[9px] font-bold mt-1">Stats</span>
            </button>
            <button 
              onClick={() => setActiveView('mood')}
              className={`flex-1 flex flex-col items-center justify-center py-2.5 rounded-2xl transition-all ${activeView === 'mood' ? 'text-rose-500 bg-rose-50' : 'text-slate-400'}`}
            >
              <Icons.Mood />
              <span className="text-[9px] font-bold mt-1">Mind</span>
            </button>
          </nav>
        </div>
      )}
    </div>
  );
};

export default App;
