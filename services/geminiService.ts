
import { GoogleGenAI, Type } from "@google/genai";
import { DailyStats, FoodEntry, Workout } from "../types.ts";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface FoodAnalysis {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: string;
}

export const analyzeFoodImage = async (base64Image: string): Promise<FoodAnalysis | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image,
              },
            },
            {
              text: 'Analyze this food photo. Estimate WHAT the food is and HOW MUCH is there (portion size). Calculate calories and macros (P/C/F) based on typical values for these portions. Output ONLY a JSON object.',
            },
          ],
        },
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: 'Common name and estimated portion size (e.g., 200g Grilled Chicken)' },
            calories: { type: Type.NUMBER, description: 'Estimated calories based on portion' },
            protein: { type: Type.NUMBER, description: 'Grams of protein' },
            carbs: { type: Type.NUMBER, description: 'Grams of carbohydrates' },
            fat: { type: Type.NUMBER, description: 'Grams of fat' },
            description: { type: Type.STRING, description: 'A short description of the identified ingredients and portion estimate' },
          },
          required: ['name', 'calories', 'protein', 'carbs', 'fat', 'description'],
        },
      },
    });

    const text = response.text?.trim() || '{}';
    return JSON.parse(text) as FoodAnalysis;
  } catch (error) {
    console.error('Error analyzing food image:', error);
    return null;
  }
};

export const getMoodCorrelations = async (stats: DailyStats, meals: FoodEntry[], workouts: Workout[]): Promise<string> => {
  try {
    const mealLog = meals.map(m => 
      `${m.name}: ${m.calories}kcal (P:${m.protein}g, C:${m.carbs}g, F:${m.fat}g)`
    ).join(', ');

    const workoutLog = workouts
      .filter(w => w.completed)
      .map(w => 
        `${w.title} (${w.type}, ${w.duration} mins)`
      ).join(', ');

    const dataSummary = {
      currentMood: stats.mood,
      steps: `${stats.steps}/${stats.stepGoal}`,
      nutrition: mealLog || "No meals logged yet",
      exercise: workoutLog || "No workouts completed yet",
      totalCalories: meals.reduce((acc, m) => acc + m.calories, 0)
    };
    
    const prompt = `Act as a world-class health scientist. Analyze this data: ${JSON.stringify(dataSummary)}. 
    How are these specific meals and workouts affecting the user's "${stats.mood}" mood? 
    Provide exactly two short, punchy, scientifically-grounded sentences.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "Your active lifestyle is clearly boosting your endorphins today!";
  } catch (error) {
    console.error('Error generating mood insight:', error);
    return "Balanced nutrition and movement are the foundations of mental well-being.";
  }
};

export const getHabitSummary = async (stats: DailyStats, meals: FoodEntry[], workouts: Workout[]): Promise<string> => {
  try {
    const mealLog = meals.map(m => m.name).join(', ');
    const workoutLog = workouts.filter(w => w.completed).map(w => w.title).join(', ');
    
    const prompt = `Summarize the user's habits for today.
    Steps: ${stats.steps}
    Mood: ${stats.mood}
    Meals: ${mealLog || 'None'}
    Workouts: ${workoutLog || 'None'}
    
    Format:
    1. "The Big Picture"
    2. "Habit Impact" (bullet points)
    3. "Golden Rule" (one tip)
    Keep it under 150 words.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    
    return response.text || "Great job staying active today!";
  } catch (error) {
    console.error('Error getting habit summary:', error);
    return "Your data shows strong commitment to your goals.";
  }
};
