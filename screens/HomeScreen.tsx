import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import DashboardCard from '../components/DashboardCard';
import ProgressRing from '../components/ProgressRing';
import { WaterDropIcon, FireIcon, MoonIcon, DumbbellIcon, CubeIcon, ScaleIcon } from '../components/icons';
import { isToday } from '../utils/dateUtils';

const HomeScreen: React.FC = () => {
  const { profile, water, calories, sleep, workouts, sugar, bmi } = useContext(AppContext);
  const WATER_GOAL = 8;
  const CALORIE_GOAL = 2000;
  const SUGAR_LIMIT = 30;

  const todayData = useMemo(() => {
    const todayWater = water.filter(w => isToday(new Date(w.date))).reduce((sum, w) => sum + w.amount, 0);
    const todayCalories = calories.filter(c => isToday(new Date(c.date))).reduce((acc, c) => ({ consumed: acc.consumed + c.consumed, burned: acc.burned + c.burned }), { consumed: 0, burned: 0 });
    const todaySleep = sleep.filter(s => isToday(new Date(s.date))).reduce((sum, s) => sum + s.duration, 0);
    const todayWorkoutDuration = workouts.filter(w => isToday(new Date(w.date))).reduce((sum, w) => sum + w.duration, 0);
    const todaySugar = sugar.filter(s => isToday(new Date(s.date))).reduce((sum, s) => sum + s.amount, 0);
    
    return { todayWater, todayCalories, todaySleep, todayWorkoutDuration, todaySugar };
  }, [water, calories, sleep, workouts, sugar]);

  const latestBmi = useMemo(() => {
    if (bmi.length === 0) return null;
    return [...bmi].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
  }, [bmi]);
  
  return (
    <div className="p-4 space-y-4">
      <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
      <p className="text-text-secondary">Here's your progress for today, {profile.gender || 'User'}. Keep it up!</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <DashboardCard title="Water Intake" icon={<WaterDropIcon />}>
          <div className="flex items-center justify-center space-x-4">
            <div className="relative">
              <ProgressRing progress={todayData.todayWater / WATER_GOAL} size={80} strokeWidth={8} />
              <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">{todayData.todayWater}</div>
            </div>
            <p className="text-text-secondary">/ {WATER_GOAL} glasses</p>
          </div>
        </DashboardCard>
        
        <DashboardCard title="Calories" icon={<FireIcon />}>
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">{todayData.todayCalories.consumed.toLocaleString()}</p>
            <p className="text-sm text-text-secondary">Consumed</p>
            <p className="text-lg font-semibold text-green-400 mt-2">{todayData.todayCalories.burned.toLocaleString()}</p>
            <p className="text-xs text-text-secondary">Burned</p>
          </div>
        </DashboardCard>

        <DashboardCard title="Sleep" icon={<MoonIcon />}>
          <div className="text-center">
            <p className="text-4xl font-bold">{todayData.todaySleep.toFixed(1)}</p>
            <p className="text-text-secondary">hours</p>
          </div>
        </DashboardCard>

        <DashboardCard title="Workout" icon={<DumbbellIcon />}>
            <div className="text-center">
                <p className="text-4xl font-bold">{todayData.todayWorkoutDuration}</p>
                <p className="text-text-secondary">minutes</p>
            </div>
        </DashboardCard>

        <DashboardCard title="Sugar Intake" icon={<CubeIcon />}>
            <div className="text-center">
                <p className={`text-4xl font-bold ${todayData.todaySugar > SUGAR_LIMIT ? 'text-red-500' : 'text-text-primary'}`}>{todayData.todaySugar}</p>
                <p className="text-text-secondary">grams</p>
                {todayData.todaySugar > SUGAR_LIMIT && <p className="text-xs text-red-400 mt-1">Limit exceeded!</p>}
            </div>
        </DashboardCard>

        <DashboardCard title="BMI" icon={<ScaleIcon />}>
          {profile.bmiGoal && latestBmi ? (
            <div className="flex items-center justify-center space-x-4">
              <div className="relative">
                <ProgressRing
                  progress={
                    latestBmi.bmi === profile.bmiGoal ? 1 : Math.min(latestBmi.bmi, profile.bmiGoal) / Math.max(latestBmi.bmi, profile.bmiGoal)
                  }
                  size={80}
                  strokeWidth={8}
                />
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold">{latestBmi.bmi.toFixed(1)}</div>
              </div>
              <p className="text-text-secondary">/ {profile.bmiGoal.toFixed(1)} goal</p>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-4xl font-bold">{latestBmi ? latestBmi.bmi.toFixed(1) : 'N/A'}</p>
              <p className="text-text-secondary">latest</p>
              {!latestBmi && <p className="text-xs text-text-secondary mt-1">Log weight & height</p>}
              {latestBmi && !profile.bmiGoal && <p className="text-xs text-text-secondary mt-1">Set a goal in Profile</p>}
            </div>
          )}
        </DashboardCard>

      </div>
    </div>
  );
};

export default HomeScreen;