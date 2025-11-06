
import React from 'react';

interface DashboardCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, icon, children, className = '' }) => {
  return (
    <div className={`bg-secondary p-4 rounded-xl shadow-lg flex flex-col ${className}`}>
      <div className="flex items-center mb-3">
        <span className="text-accent">{icon}</span>
        <h3 className="text-lg font-semibold ml-3 text-text-primary">{title}</h3>
      </div>
      <div className="flex-grow flex flex-col justify-center">
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;
