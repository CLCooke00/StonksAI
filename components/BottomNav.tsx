import React from 'react';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const NavItem: React.FC<{
  tab: Tab;
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  icon: React.ReactNode;
  label: string;
}> = ({ tab, activeTab, onTabChange, icon, label }) => {
  const isActive = activeTab === tab;
  return (
    <button
      onClick={() => onTabChange(tab)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-all duration-300 ease-in-out transform ${
        isActive ? 'text-green-400 scale-110' : 'text-gray-400'
      }`}
      aria-label={`Navigate to ${label}`}
      aria-current={isActive ? 'page' : undefined}
    >
      {icon}
      <span className="text-xs font-medium tracking-wider">{label}</span>
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 max-w-4xl mx-auto bg-gray-900/80 backdrop-blur-lg border-t border-gray-700/50 rounded-t-2xl shadow-lg z-30">
      <div className="flex justify-around items-center h-full">
        <NavItem
          tab={Tab.News}
          activeTab={activeTab}
          onTabChange={onTabChange}
          label="News"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 12h6m-3-4h.01" />
            </svg>
          }
        />
        <NavItem
          tab={Tab.Forum}
          activeTab={activeTab}
          onTabChange={onTabChange}
          label="Forum"
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          }
        />
        <NavItem
          tab={Tab.Simulator}
          activeTab={activeTab}
          onTabChange={onTabChange}
          label="Simulator"
          icon={
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
      </div>
    </nav>
  );
};

export default BottomNav;