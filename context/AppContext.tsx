import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { AppState, AppContextType, UserProfile, WorkoutLog, WaterLog, CalorieLog, SleepLog, SugarLog, BmiLog } from '../types';

const initialState: AppState = {
  profile: { age: null, gender: '', height: null, weight: null, bmiGoal: null },
  workouts: [],
  water: [],
  calories: [],
  sleep: [],
  sugar: [],
  bmi: [],
  isInitialized: false,
};

export const AppContext = createContext<AppContextType>({
  ...initialState,
  setProfile: () => {},
  addWorkout: () => {},
  addWater: () => {},
  addCalories: () => {},
  addSleep: () => {},
  addSugar: () => {},
  addBmi: () => {},
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(initialState);

  useEffect(() => {
    try {
      const storedState = localStorage.getItem('fitlifeState');
      if (storedState) {
        const parsedState = JSON.parse(storedState);
        const fullState = {
            ...initialState,
            ...parsedState,
            profile: {
                ...initialState.profile,
                ...parsedState.profile,
            },
            isInitialized: true,
        };
        setState(fullState);
      } else {
        setState(prevState => ({ ...prevState, isInitialized: true }));
      }
    } catch (error) {
      console.error("Failed to load state from localStorage", error);
      setState(prevState => ({ ...prevState, isInitialized: true }));
    }
  }, []);

  useEffect(() => {
    if (state.isInitialized) {
        try {
            localStorage.setItem('fitlifeState', JSON.stringify({ ...state, isInitialized: undefined }));
        } catch (error) {
            console.error("Failed to save state to localStorage", error);
        }
    }
  }, [state]);

  const setProfile = useCallback((profile: UserProfile) => {
    setState(prevState => ({ ...prevState, profile }));
  }, []);

  const addLog = <T extends Omit<WorkoutLog, 'id'|'date'> | Omit<WaterLog, 'id'|'date'> | Omit<CalorieLog, 'id'|'date'> | Omit<SleepLog, 'id'|'date'> | Omit<SugarLog, 'id'|'date'> | Omit<BmiLog, 'id'|'date'>>(logType: keyof AppState, logData: T) => {
    const newLog = {
      ...logData,
      id: new Date().toISOString() + Math.random(),
      date: new Date().toISOString(),
    };
    setState(prevState => ({
      ...prevState,
      [logType]: [...(prevState[logType] as any[]), newLog],
    }));
  };
  
  const addWorkout = useCallback((workout: Omit<WorkoutLog, 'id' | 'date'>) => addLog('workouts', workout), []);
  const addWater = useCallback((water: Omit<WaterLog, 'id' | 'date'>) => addLog('water', water), []);
  const addCalories = useCallback((calorie: Omit<CalorieLog, 'id' | 'date'>) => addLog('calories', calorie), []);
  const addSleep = useCallback((sleep: Omit<SleepLog, 'id' | 'date'>) => addLog('sleep', sleep), []);
  const addSugar = useCallback((sugar: Omit<SugarLog, 'id' | 'date'>) => addLog('sugar', sugar), []);
  const addBmi = useCallback((bmi: Omit<BmiLog, 'id' | 'date'>) => addLog('bmi', bmi), []);

  return (
    <AppContext.Provider value={{ ...state, setProfile, addWorkout, addWater, addCalories, addSleep, addSugar, addBmi }}>
      {children}
    </AppContext.Provider>
  );
};