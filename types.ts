export type Screen = 'home' | 'log' | 'insights' | 'profile';

export type Gender = 'male' | 'female' | 'other' | '';

export interface UserProfile {
  age: number | null;
  gender: Gender;
  height: number | null; // in cm
  weight: number | null; // in kg
  bmiGoal: number | null;
}

export interface Log {
  id: string;
  date: string; // ISO string
}

export interface WorkoutLog extends Log {
  type: string;
  duration: number; // in minutes
  calories: number;
}

export interface WaterLog extends Log {
  amount: number; // in glasses
}

export interface CalorieLog extends Log {
  consumed: number;
  burned: number;
}

export interface SleepLog extends Log {
  duration: number; // in hours
}

export interface SugarLog extends Log {
  amount: number; // in grams
}

export interface BmiLog extends Log {
  bmi: number;
}

export interface AppState {
  profile: UserProfile;
  workouts: WorkoutLog[];
  water: WaterLog[];
  calories: CalorieLog[];
  sleep: SleepLog[];
  sugar: SugarLog[];
  bmi: BmiLog[];
  isInitialized: boolean;
}

export interface AppContextType extends AppState {
  setProfile: (profile: UserProfile) => void;
  addWorkout: (workout: Omit<WorkoutLog, 'id' | 'date'>) => void;
  addWater: (water: Omit<WaterLog, 'id' | 'date'>) => void;
  addCalories: (calorie: Omit<CalorieLog, 'id' | 'date'>) => void;
  addSleep: (sleep: Omit<SleepLog, 'id' | 'date'>) => void;
  addSugar: (sugar: Omit<SugarLog, 'id' | 'date'>) => void;
  addBmi: (bmi: Omit<BmiLog, 'id' | 'date'>) => void;
}