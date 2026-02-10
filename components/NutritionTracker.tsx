
import React, { useState, useRef } from 'react';
import { FoodEntry } from '../types.ts';
import { Icons } from '../constants.tsx';
import { analyzeFoodImage } from '../services/geminiService.ts';

interface NutritionTrackerProps {
  entries: FoodEntry[];
  onAddEntry: (entry: FoodEntry) => void;
}

const NutritionTracker: React.FC<NutritionTrackerProps> = ({ entries, onAddEntry }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const result = event.target?.result as string;
      const base64 = result.split(',')[1];
      setPreviewUrl(result);
      
      setIsAnalyzing(true);
      try {
        const analysis = await analyzeFoodImage(base64);
        if (analysis) {
          onAddEntry({
            id: Date.now().toString(),
            name: analysis.name,
            calories: analysis.calories,
            protein: analysis.protein,
            carbs: analysis.carbs,
            fat: analysis.fat,
            timestamp: Date.now(),
            imageUrl: result
          });
        }
      } catch (err) {
        console.error("Analysis failed", err);
      } finally {
        setIsAnalyzing(false);
        setPreviewUrl(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Nutrition Journal</h1>
          <p className="text-slate-500 mt-1">AI-powered calorie detection for your meals</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-[1.5rem] shadow-xl shadow-emerald-100 transition-all active:scale-95 flex items-center gap-3 font-black uppercase text-xs tracking-widest disabled:opacity-50"
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <Icons.Plus />
          )}
          <span>Add New Meal</span>
        </button>
      </header>

      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleImageUpload}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Upload Area / Loading State */}
        <div className="lg:col-span-4 space-y-6">
          {isAnalyzing ? (
            <div className="bg-emerald-50 border border-emerald-100 rounded-[2.5rem] p-10 text-center animate-pulse">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                 <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <h3 className="text-emerald-900 font-black uppercase text-sm tracking-widest mb-2">Analyzing Portions</h3>
              <p className="text-emerald-700 text-sm font-medium">Gemini is estimating macros and calories from your photo...</p>
            </div>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 text-center hover:border-emerald-400 hover:bg-emerald-50/30 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 bg-slate-50 group-hover:bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors">
                <Icons.Nutrition />
              </div>
              <h3 className="text-slate-900 font-black uppercase text-sm tracking-widest mb-2">Snap your meal</h3>
              <p className="text-slate-400 text-sm font-medium px-4">Upload a clear photo of your dish to track calories instantly.</p>
            </div>
          )}

          {/* Daily Goal Progress Bar for Nutrition View */}
          <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white">
            <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500 mb-6">Daily Budget</h4>
            <div className="flex justify-between items-end mb-3">
               <div className="text-3xl font-black">{entries.reduce((s,m) => s+m.calories, 0)} <span className="text-sm font-medium opacity-40">kcal</span></div>
               <div className="text-xs font-bold text-slate-400 tracking-wider">Goal: 2200</div>
            </div>
            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                style={{ width: `${Math.min((entries.reduce((s,m) => s+m.calories, 0) / 2200) * 100, 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Right Side: Log History */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] ml-2">Timeline</h2>
          {entries.length === 0 ? (
            <div className="bg-white rounded-[2.5rem] border border-slate-200 p-20 text-center">
               <p className="text-slate-400 font-medium text-lg">Your food journal is empty for today.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {entries.map(entry => (
                <div key={entry.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-all group">
                  <div className="flex gap-4">
                    {entry.imageUrl ? (
                      <img src={entry.imageUrl} alt={entry.name} className="w-24 h-24 rounded-2xl object-cover flex-shrink-0" />
                    ) : (
                      <div className="w-24 h-24 rounded-2xl bg-slate-100 flex items-center justify-center flex-shrink-0"><Icons.Nutrition /></div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black text-slate-900 truncate tracking-tight">{entry.name}</h4>
                      </div>
                      <div className="text-2xl font-black text-emerald-600 mb-2">{entry.calories} <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">kcal</span></div>
                      <div className="flex gap-2">
                        <div className="bg-slate-50 px-2 py-1 rounded-lg text-[10px] font-bold text-slate-500">P: {entry.protein}g</div>
                        <div className="bg-slate-50 px-2 py-1 rounded-lg text-[10px] font-bold text-slate-500">C: {entry.carbs}g</div>
                        <div className="bg-slate-50 px-2 py-1 rounded-lg text-[10px] font-bold text-slate-500">F: {entry.fat}g</div>
                      </div>
                    </div>
                  </div>
                </div>
              )).reverse()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NutritionTracker;
