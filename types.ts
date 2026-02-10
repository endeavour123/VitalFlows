
export enum MoodType {
  GREAT = 'great',
  GOOD = 'good',
  OKAY = 'okay',
  LOW = 'low',
  STRESSED = 'stressed'
}

export interface FoodEntry {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: number;
  imageUrl?: string;
}

export interface Workout {
  id: string;
  title: string;
  duration: number; // minutes
  type: 'cardio' | 'strength' | 'flexibility' | 'yoga';
  completed: boolean;
  scheduledTime: string;
}

export interface Goal {
  type: 'Weight Loss' | 'Muscle Gain' | 'Endurance' | 'Maintenance';
  targetValue: number;
  currentValue: number;
  unit: string;
  startDate: string;
  targetDate: string;
}

export interface DailyStats {
  steps: number;
  stepGoal: number;
  waterIntake: number; // ml
  waterGoal: number;
  mood: MoodType | null;
  caloriesBurned: number;
  calorieGoal: number;
}

export type View = 'dashboard' | 'fitness' | 'nutrition' | 'mood' | 'settings' | 'insights';
