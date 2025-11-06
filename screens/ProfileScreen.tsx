import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import type { Gender } from '../types';
import { IdentificationIcon, ArrowsUpDownIcon, WeightIcon, BullseyeIcon } from '../components/icons';

interface ProfileScreenProps {
    isInitialSetup: boolean;
}

const GenderButton: React.FC<{
    value: Gender;
    current: Gender;
    onClick: (value: Gender) => void;
    children: React.ReactNode;
}> = ({ value, current, onClick, children }) => (
    <button
        type="button"
        onClick={() => onClick(value)}
        className={`w-full text-center py-3 px-4 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-secondary focus:ring-highlight ${
            current === value ? 'bg-accent text-white shadow-lg' : 'bg-primary hover:bg-gray-800 text-text-secondary'
        }`}
    >
        {children}
    </button>
);

const ProfileScreen: React.FC<ProfileScreenProps> = ({ isInitialSetup }) => {
    const { profile, setProfile, addBmi } = useContext(AppContext);
    
    const [age, setAge] = useState<string>(profile.age?.toString() || '');
    const [gender, setGender] = useState<Gender>(profile.gender || '');
    const [height, setHeight] = useState<string>(profile.height?.toString() || '');
    const [weight, setWeight] = useState<string>(profile.weight?.toString() || '');
    const [bmiGoal, setBmiGoal] = useState<string>(profile.bmiGoal?.toString() || '');
    const [message, setMessage] = useState('');

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const newProfile = {
            age: age ? parseInt(age, 10) : null,
            gender: gender,
            height: height ? parseInt(height, 10) : null,
            weight: weight ? parseInt(weight, 10) : null,
            bmiGoal: bmiGoal ? parseFloat(bmiGoal) : null,
        };
        setProfile(newProfile);

        if (newProfile.height && newProfile.weight) {
            const heightInMeters = newProfile.height / 100;
            const bmiValue = newProfile.weight / (heightInMeters * heightInMeters);
            if (!isNaN(bmiValue) && isFinite(bmiValue)) {
                addBmi({ bmi: bmiValue });
            }
        }
        
        if (!isInitialSetup) {
            setMessage('Profile saved successfully!');
            setTimeout(() => setMessage(''), 3000);
        }
    };

    const inputClasses = "w-full bg-primary border border-gray-600 rounded-lg p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-accent transition-all";
    const buttonClasses = "w-full bg-gradient-to-r from-accent to-highlight text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-lg";
    const labelClasses = "block text-sm font-medium text-text-secondary mb-1";
    const inputWrapperClasses = "relative";
    const iconClasses = "absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400";

    if (isInitialSetup) {
        const backgroundStyle = {
            backgroundImage: "url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2575&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        };
        return (
            <div
                className="min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center justify-center p-4 font-sans relative"
                style={backgroundStyle}
            >
                <div className="absolute inset-0 bg-black/60 z-0"></div>
                <div className="relative z-10 w-full max-w-md bg-secondary/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 space-y-6 animate-fade-in border border-gray-700">
                    <div className="text-center">
                        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500 pb-2">Welcome to FitLife</h1>
                        <p className="text-text-secondary">Let's set up your profile to personalize your journey.</p>
                    </div>
                    
                    <form onSubmit={handleSave} className="space-y-4">
                         <div className={inputWrapperClasses}>
                            <IdentificationIcon className={iconClasses} />
                            <input id="age" type="number" value={age} onChange={e => setAge(e.target.value)} className={inputClasses} placeholder="Age" required/>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <GenderButton value="male" current={gender} onClick={setGender}>Male</GenderButton>
                            <GenderButton value="female" current={gender} onClick={setGender}>Female</GenderButton>
                            <GenderButton value="other" current={gender} onClick={setGender}>Other</GenderButton>
                        </div>
                        
                        <div className={inputWrapperClasses}>
                            <ArrowsUpDownIcon className={iconClasses} />
                            <input id="height" type="number" value={height} onChange={e => setHeight(e.target.value)} className={inputClasses} placeholder="Height (cm)" required/>
                        </div>
                        
                        <div className={inputWrapperClasses}>
                             <WeightIcon className={iconClasses} />
                            <input id="weight" type="number" value={weight} onChange={e => setWeight(e.target.value)} className={inputClasses} placeholder="Weight (kg)" required/>
                        </div>
                       
                        <div className={inputWrapperClasses}>
                            <BullseyeIcon className={iconClasses} />
                            <input id="bmiGoal" type="number" step="0.1" value={bmiGoal} onChange={e => setBmiGoal(e.target.value)} className={inputClasses} placeholder="BMI Goal (Optional)" />
                        </div>

                        <button type="submit" className={buttonClasses} style={{marginTop: '2rem'}}>Get Started</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4">
            <h1 className="text-3xl font-bold mb-6">Your Profile</h1>
            <form onSubmit={handleSave} className="space-y-4">
                <div>
                    <label htmlFor="age" className={labelClasses}>Age</label>
                    <input id="age" type="number" value={age} onChange={e => setAge(e.target.value)} className={inputClasses.replace('pl-10', 'p-2')} placeholder="e.g., 25" required/>
                </div>
                <div>
                    <label htmlFor="gender" className={labelClasses}>Gender</label>
                    <select id="gender" value={gender} onChange={e => setGender(e.target.value as Gender)} className={inputClasses.replace('pl-10', 'p-2')} required>
                        <option value="" disabled>Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="height" className={labelClasses}>Height (cm)</label>
                    <input id="height" type="number" value={height} onChange={e => setHeight(e.target.value)} className={inputClasses.replace('pl-10', 'p-2')} placeholder="e.g., 175" required/>
                </div>
                <div>
                    <label htmlFor="weight" className={labelClasses}>Weight (kg)</label>
                    <input id="weight" type="number" value={weight} onChange={e => setWeight(e.target.value)} className={inputClasses.replace('pl-10', 'p-2')} placeholder="e.g., 70" required/>
                </div>
                <div>
                    <label htmlFor="bmiGoal" className={labelClasses}>BMI Goal</label>
                    <input id="bmiGoal" type="number" step="0.1" value={bmiGoal} onChange={e => setBmiGoal(e.target.value)} className={inputClasses.replace('pl-10', 'p-2')} placeholder="e.g., 22.5" />
                </div>
                <button type="submit" className={buttonClasses.replace('transform hover:scale-105', '')}>Save Changes</button>
                {message && <p className="text-green-400 text-center mt-4">{message}</p>}
            </form>
        </div>
    );
};

export default ProfileScreen;