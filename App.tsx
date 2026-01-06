
import React, { useState } from 'react';
import Welcome from './views/Welcome';
import Feed from './views/Feed';
import TrendDetail from './views/TrendDetail';
import GenerationProfiles from './views/GenerationProfiles';
import Profile from './views/Profile';
import AIEditor from './views/AIEditor';
import BottomNav from './components/BottomNav';
import { Trend } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'welcome' | 'feed' | 'detail' | 'profiles' | 'profile' | 'ai-edit'>('welcome');
  const [selectedTrend, setSelectedTrend] = useState<Trend | null>(null);

  const navigateToDetail = (trend: Trend) => {
    setSelectedTrend(trend);
    setCurrentView('detail');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'welcome':
        return (
          <Welcome 
            onStart={() => setCurrentView('feed')} 
            onExplore={() => setCurrentView('profiles')} 
          />
        );
      case 'feed':
        return (
          <Feed 
            onTrendSelect={navigateToDetail} 
            onBack={() => setCurrentView('welcome')} 
          />
        );
      case 'detail':
        return selectedTrend ? (
          <TrendDetail 
            trend={selectedTrend} 
            onBack={() => setCurrentView('feed')} 
          />
        ) : null;
      case 'profiles':
        return <GenerationProfiles />;
      case 'profile':
        return <Profile />;
      case 'ai-edit':
        return <AIEditor />;
      default:
        return <Welcome onStart={() => setCurrentView('feed')} onExplore={() => setCurrentView('profiles')} />;
    }
  };

  const handleTabChange = (tabId: string) => {
    if (tabId === 'feed') setCurrentView('feed');
    if (tabId === 'search') setCurrentView('profiles');
    if (tabId === 'ai-edit') setCurrentView('ai-edit');
    if (tabId === 'profile') setCurrentView('profile');
    if (tabId === 'favorites') setCurrentView('profile'); // Demo simplification
  };

  const currentTab = (() => {
    if (currentView === 'feed' || currentView === 'detail') return 'feed';
    if (currentView === 'profiles') return 'search';
    if (currentView === 'ai-edit') return 'ai-edit';
    if (currentView === 'profile') return 'profile';
    return '';
  })();

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-2xl relative overflow-x-hidden">
      {renderContent()}
      
      {currentView !== 'welcome' && (
        <BottomNav currentTab={currentTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
};

export default App;
