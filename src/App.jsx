import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import OverviewTab from './tabs/OverviewTab';
import InDomainTab from './tabs/InDomainTab';
import CrossDomainTab from './tabs/CrossDomainTab';
import ContinuationTab from './tabs/ContinuationTab';
import PlaygroundTab from './tabs/PlaygroundTab';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'indomain':
        return <InDomainTab />;
      case 'crossdomain':
        return <CrossDomainTab />;
      case 'continuation':
        return <ContinuationTab />;
      case 'playground':
        return <PlaygroundTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
