
import React, { useState, useEffect } from 'react';
import { MoodType, DailyStats, FoodEntry, Workout } from '../types';
import { MOOD_EMOJIS } from '../constants';
import { getMoodCorrelations } from '../services/geminiService';

interface MoodTrackerProps {
  currentMood: MoodType | null;
  onSelectMood: (mood: MoodType) => void;
  stats: DailyStats;
  meals: FoodEntry[];
  workouts: Workout[];
}

const MoodTracker: React.FC<MoodTrackerProps> = ({ currentMood, onSelectMood, stats, meals, workouts }) => {
  const [note, setNote] = useState('');
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    if (currentMood && !insight) {
      handleGenerateInsight();
    }
  }, [currentMood]);

  const handleGenerateInsight = async () => {
    setLoadingInsight(true);
    const result = await getMoodCorrelations(stats, meals, workouts);
    setInsight(result);
    setLoadingInsight(false);
  };

  return (
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-end pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Wellness</h1>
          <p className="text-slate-500 text-sm">Mind & Body connection</p>
        </div>
      </header>

      {/* Bird's Eye View Analysis */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 rounded-[2rem] text-white shadow-xl shadow-indigo-100 overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
             <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest opacity-80">AI Impact Analysis</span>
          </div>
          <h3 className="font-bold text-lg leading-tight">Body-Mind Correlation</h3>
          <p className="text-indigo-100 text-sm mt-3 font-medium leading-relaxed italic">
            {loadingInsight ? "Analyzing your patterns..." : (insight || "Log your mood to see how your activities impact your mental state.")}
          </p>
          {!loadingInsight && currentMood && (
             <button 
              onClick={handleGenerateInsight}
              className="mt-4 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors"
             >
               Refresh Insights
             </button>
          )}
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
        <h3 className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-6">How do you feel?</h3>
        <div className="grid grid-cols-5 gap-2">
          {Object.entries(MOOD_EMOJIS).map(([key, info]) => (
            <button 
              key={key}
              onClick={() => onSelectMood(key as MoodType)}
              className={`flex flex-col items-center transition-all ${currentMood === key ? 'scale-110' : 'opacity-40 hover:opacity-100 grayscale hover:grayscale-0'}`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-2 ${currentMood === key ? info.color : 'bg-slate-50'}`}>
                {info.emoji}
              </div>
              <span className={`text-[10px] font-bold ${currentMood === key ? 'text-slate-900' : 'text-slate-400'}`}>{info.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <h3 className="text-slate-800 font-bold text-sm mb-4">Mindfulness Note</h3>
        <textarea 
          placeholder="Write down a thought or what's on your mind..."
          className="w-full h-32 bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-sky-500 resize-none"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button 
          className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-sm mt-4 shadow-lg active:scale-95 transition-all disabled:opacity-50"
          disabled={!currentMood}
        >
          Save Daily Entry
        </button>
      </div>
    </div>
  );
};

export default MoodTracker;
