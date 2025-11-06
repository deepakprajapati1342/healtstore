
import React, { useState, useContext, useEffect } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import LogScreen from './screens/LogScreen';
import InsightsScreen from './screens/InsightsScreen';
import ProfileScreen from './screens/ProfileScreen';
import { AppContext } from './context/AppContext';
import type { Screen } from './types';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('home');
  const { profile, isInitialized } = useContext(AppContext);

  const renderScreen = () => {
    // If data is loading or profile not set, force profile screen
    if (!isInitialized) return <div className="flex items-center justify-center h-screen">Loading...</div>;
    if (!profile.age || !profile.gender) {
        return <ProfileScreen isInitialSetup={true} />;
    }

    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;
      case 'log':
        return <LogScreen />;
      case 'insights':
        return <InsightsScreen />;
      case 'profile':
        return <ProfileScreen isInitialSetup={false} />;
      default:
        return <HomeScreen />;
    }
  };
  
  return (
    <div className="min-h-screen bg-primary font-sans">
      <main className="pb-20">
        {renderScreen()}
      </main>
      {isInitialized && profile.age && profile.gender && (
        <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
      )}
    </div>
  );
};

export default App;
