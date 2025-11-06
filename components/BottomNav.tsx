
import React from 'react';
import type { Screen } from '../types';
import { HomeIcon, PlusCircleIcon, ChartBarIcon, UserCircleIcon } from './icons';

interface BottomNavProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-1/4 pt-2 pb-1 transition-colors duration-200 ${
      isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'
    }`}
  >
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'log', label: 'Log', icon: <PlusCircleIcon /> },
    { id: 'insights', label: 'Insights', icon: <ChartBarIcon /> },
    { id: 'profile', label: 'Profile', icon: <UserCircleIcon /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-secondary border-t border-gray-700 flex justify-around items-center shadow-lg">
      {navItems.map((item) => (
        <NavItem
          key={item.id}
          label={item.label}
          icon={item.icon}
          isActive={activeScreen === item.id}
          onClick={() => setActiveScreen(item.id as Screen)}
        />
      ))}
    </nav>
  );
};

export default BottomNav;
