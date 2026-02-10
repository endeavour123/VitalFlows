
import React from 'react';

export const COLORS = {
  primary: '#0ea5e9', // sky-500
  secondary: '#6366f1', // indigo-500
  accent: '#f43f5e', // rose-500
  success: '#10b981', // emerald-500
  warning: '#f59e0b', // amber-500
};

export const MOOD_EMOJIS: Record<string, { emoji: string; label: string; color: string }> = {
  great: { emoji: '🤩', label: 'Great', color: 'bg-emerald-100 text-emerald-600' },
  good: { emoji: '😊', label: 'Good', color: 'bg-sky-100 text-sky-600' },
  okay: { emoji: '😐', label: 'Okay', color: 'bg-slate-100 text-slate-600' },
  low: { emoji: '😔', label: 'Low', color: 'bg-amber-100 text-amber-600' },
  stressed: { emoji: '😫', label: 'Stressed', color: 'bg-rose-100 text-rose-600' },
};

export const Icons = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
  ),
  Fitness: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.767-2.828-2.829 1.767-1.767a2 2 0 1 1-2.828-2.829l1.767-1.767-2.828-2.828 1.767-1.767a2 2 0 1 1-2.828-2.829l1.767-1.767a2 2 0 1 1-2.829-2.828l2.828 2.828 1.768-1.768 2.828 2.828-1.767 1.768 2.828 2.828 1.768-1.767 2.828 2.828-1.767 1.767 2.828 2.829-1.768 1.767 2.829 2.829z"/></svg>
  ),
  Nutrition: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v15a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
  ),
  Mood: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>
  ),
  Insights: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
  ),
  Plus: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  ),
  Camera: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>
  )
};
