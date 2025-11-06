
import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const LogSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-secondary rounded-lg">
            <button
                className="w-full p-4 text-left font-semibold flex justify-between items-center"
                onClick={() => setIsOpen(!isOpen)}
            >
                {title}
                <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>▼</span>
            </button>
            {isOpen && <div className="p-4 border-t border-gray-700">{children}</div>}
        </div>
    );
};

const LogScreen: React.FC = () => {
    const { addWorkout, addWater, addCalories, addSleep, addSugar } = useContext(AppContext);
    
    const [workoutType, setWorkoutType] = useState('');
    const [duration, setDuration] = useState('');
    const [caloriesBurned, setCaloriesBurned] = useState('');

    const [waterAmount, setWaterAmount] = useState('1');
    const [caloriesConsumed, setCaloriesConsumed] = useState('');
    const [sleepDuration, setSleepDuration] = useState('');
    const [sugarAmount, setSugarAmount] = useState('');

    const handleAddWorkout = (e: React.FormEvent) => {
        e.preventDefault();
        if (workoutType && duration && caloriesBurned) {
            addWorkout({ type: workoutType, duration: +duration, calories: +caloriesBurned });
            setWorkoutType('');
            setDuration('');
            setCaloriesBurned('');
        }
    };
    
    const handleAddWater = (e: React.FormEvent) => {
        e.preventDefault();
        addWater({ amount: +waterAmount });
    };

    const handleAddCalories = (e: React.FormEvent) => {
        e.preventDefault();
        if(caloriesConsumed && caloriesBurned) {
             addCalories({ consumed: +caloriesConsumed, burned: +caloriesBurned });
             setCaloriesConsumed('');
             setCaloriesBurned('');
        } else if (caloriesConsumed) {
            addCalories({ consumed: +caloriesConsumed, burned: 0 });
            setCaloriesConsumed('');
        }
    };

    const handleAddSleep = (e: React.FormEvent) => {
        e.preventDefault();
        if(sleepDuration) {
            addSleep({ duration: +sleepDuration });
            setSleepDuration('');
        }
    };
    
    const handleAddSugar = (e: React.FormEvent) => {
        e.preventDefault();
        if(sugarAmount) {
            addSugar({ amount: +sugarAmount });
            setSugarAmount('');
        }
    };


    const inputClasses = "w-full bg-primary border border-gray-600 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-accent";
    const buttonClasses = "w-full bg-accent text-white font-bold py-2 px-4 rounded-md hover:bg-highlight transition-colors";
    const labelClasses = "block text-sm font-medium text-text-secondary mb-1";
    
    return (
        <div className="p-4 space-y-4">
            <h1 className="text-3xl font-bold">Log Activity</h1>
            <div className="space-y-4">
                <LogSection title="Log Workout">
                    <form onSubmit={handleAddWorkout} className="space-y-4">
                        <div>
                            <label className={labelClasses}>Workout Type</label>
                            <input type="text" value={workoutType} onChange={e => setWorkoutType(e.target.value)} className={inputClasses} placeholder="e.g., Running" />
                        </div>
                        <div>
                            <label className={labelClasses}>Duration (minutes)</label>
                            <input type="number" value={duration} onChange={e => setDuration(e.target.value)} className={inputClasses} placeholder="30" />
                        </div>
                        <div>
                            <label className={labelClasses}>Calories Burned</label>
                            <input type="number" value={caloriesBurned} onChange={e => setCaloriesBurned(e.target.value)} className={inputClasses} placeholder="300" />
                        </div>
                        <button type="submit" className={buttonClasses}>Add Workout</button>
                    </form>
                </LogSection>
                <LogSection title="Log Water Intake">
                    <form onSubmit={handleAddWater} className="space-y-4">
                        <p>Quick Add:</p>
                        <div className="flex justify-around items-center">
                            <button type="button" onClick={() => addWater({amount: 1})} className="bg-blue-500 rounded-full h-16 w-16 flex items-center justify-center text-lg font-bold">+1 Glass</button>
                        </div>
                    </form>
                </LogSection>
                <LogSection title="Log Calories">
                     <form onSubmit={handleAddCalories} className="space-y-4">
                        <div>
                            <label className={labelClasses}>Calories Consumed</label>
                            <input type="number" value={caloriesConsumed} onChange={e => setCaloriesConsumed(e.target.value)} className={inputClasses} placeholder="500" />
                        </div>
                        <button type="submit" className={buttonClasses}>Add Calories</button>
                    </form>
                </LogSection>
                <LogSection title="Log Sleep">
                    <form onSubmit={handleAddSleep} className="space-y-4">
                        <div>
                            <label className={labelClasses}>Sleep Duration (hours)</label>
                            <input type="number" step="0.5" value={sleepDuration} onChange={e => setSleepDuration(e.target.value)} className={inputClasses} placeholder="8" />
                        </div>
                        <button type="submit" className={buttonClasses}>Add Sleep</button>
                    </form>
                </LogSection>
                <LogSection title="Log Sugar">
                     <form onSubmit={handleAddSugar} className="space-y-4">
                        <div>
                            <label className={labelClasses}>Sugar Intake (grams)</label>
                            <input type="number" value={sugarAmount} onChange={e => setSugarAmount(e.target.value)} className={inputClasses} placeholder="15" />
                        </div>
                        <button type="submit" className={buttonClasses}>Add Sugar</button>
                    </form>
                </LogSection>
            </div>
        </div>
    );
};

export default LogScreen;
