
import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import InsightsChart from '../components/InsightsChart';
import type { WorkoutLog } from '../types';

const InsightsScreen: React.FC = () => {
    const { bmi, sleep, workouts } = useContext(AppContext);

    const formattedBmiData = useMemo(() => 
        [...bmi]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map(log => ({
            date: new Date(log.date).toLocaleDateString(),
            BMI: log.bmi.toFixed(2),
        })), [bmi]);

    const formattedSleepData = useMemo(() => 
        [...sleep]
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .map(log => ({
            date: new Date(log.date).toLocaleDateString(),
            Hours: log.duration,
        })), [sleep]);
    
    const sortedWorkouts = useMemo(() => 
        [...workouts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
        [workouts]
    );

    return (
        <div className="p-4 space-y-6">
            <h1 className="text-3xl font-bold">Your Insights</h1>
            
            <div>
                <h2 className="text-xl font-semibold mb-2">BMI Trend</h2>
                <InsightsChart data={formattedBmiData} xAxisKey="date" yAxisKey="BMI" yAxisLabel="BMI"/>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Sleep Trend</h2>
                <InsightsChart data={formattedSleepData} xAxisKey="date" yAxisKey="Hours" yAxisLabel="Hours of Sleep"/>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Workout History</h2>
                <div className="bg-secondary rounded-lg max-h-96 overflow-y-auto">
                    {sortedWorkouts.length > 0 ? (
                        <ul className="divide-y divide-gray-700">
                            {sortedWorkouts.map((workout: WorkoutLog) => (
                                <li key={workout.id} className="p-4 flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold">{workout.type}</p>
                                        <p className="text-sm text-text-secondary">{new Date(workout.date).toLocaleString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p>{workout.duration} min</p>
                                        <p className="text-sm text-green-400">{workout.calories} kcal</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="p-4 text-text-secondary">No workouts logged yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InsightsScreen;
