import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import Discover from './components/Discover';
import Create from './components/Create';
import Profile from './components/Profile';
import CommunityFeeds from './components/CommunityFeeds';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'discover':
        return <Discover />;
      case 'create':
        return <Create />;
      case 'community':
        return <CommunityFeeds />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <AppShell activeView={activeView} onViewChange={setActiveView}>
        {renderView()}
      </AppShell>
    </div>
  );
}

export default App;