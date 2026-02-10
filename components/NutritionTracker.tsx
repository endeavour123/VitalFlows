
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
    <div className="space-y-6 pb-24">
      <header className="flex justify-between items-end pt-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Meal Log</h1>
          <p className="text-slate-500 text-sm">Upload photos for calorie detection</p>
        </div>
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 disabled:opacity-50"
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            <>
              <Icons.Plus />
              <span className="font-semibold text-sm">Upload Photo</span>
            </>
          )}
        </button>
      </header>

      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        ref={fileInputRef} 
        onChange={handleImageUpload}
      />

      {isAnalyzing && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center animate-pulse">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
             <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-emerald-700 font-bold">AI is calculating calories & portions...</p>
        </div>
      )}

      {previewUrl && !isAnalyzing && (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
          <img src={previewUrl} alt="Preview" className="w-full h-48 object-cover" />
          <div className="p-4 text-center">
            <p className="text-slate-500 animate-pulse">Finalizing analysis...</p>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">Today's Meals</h2>
        {entries.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-[2.5rem] border border-dashed border-slate-200">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icons.Nutrition />
            </div>
            <p className="text-slate-400 font-medium px-8">No meals yet. Upload a photo of your breakfast, lunch or dinner!</p>
          </div>
        ) : (
          entries.map(entry => (
            <div key={entry.id} className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex gap-4 hover:border-emerald-200 transition-colors">
              {entry.imageUrl ? (
                <img src={entry.imageUrl} alt={entry.name} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0" />
              ) : (
                <div className="w-20 h-20 rounded-2xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <Icons.Nutrition />
                </div>
              )}
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-slate-800 truncate leading-tight">{entry.name}</h4>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">{new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-sm font-bold text-slate-600">{entry.calories} kcal</span>
                  <div className="h-3 w-[1px] bg-slate-200"></div>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold text-sky-600">P: {entry.protein}g</span>
                    <span className="text-[10px] font-bold text-indigo-600">C: {entry.carbs}g</span>
                    <span className="text-[10px] font-bold text-rose-600">F: {entry.fat}g</span>
                  </div>
                </div>
              </div>
            </div>
          )).reverse()
        )}
      </div>
    </div>
  );
};

export default NutritionTracker;
