
import React, { useState, useCallback } from 'react';
import { Tab } from './types';
import NewsScreen from './screens/NewsScreen';
import ForumScreen from './screens/ForumScreen';
import SimulatorScreen from './screens/SimulatorScreen';
import BottomNav from './components/BottomNav';
import Header from './components/Header';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.News);

  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab);
  }, []);

  const renderScreen = () => {
    switch (activeTab) {
      case Tab.News:
        return <NewsScreen />;
      case Tab.Forum:
        return <ForumScreen />;
      case Tab.Simulator:
        return <SimulatorScreen />;
      default:
        return <NewsScreen />;
    }
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-b from-gray-900 to-black text-gray-100 font-sans flex flex-col antialiased overflow-hidden">
      <div className="max-w-4xl mx-auto w-full h-full flex flex-col relative">
        <Header />
        <main className="flex-grow overflow-y-auto pb-20">
            <div className="relative">
                {renderScreen()}
            </div>
        </main>
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </div>
    </div>
  );
};

export default App;
