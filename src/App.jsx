import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomeHub from './pages/HomeHub';
import HealthDashboard from './pages/HealthDashboard';
import SmartOnboarding from './pages/SmartOnboarding';

// Placeholder components for other routes
const Placeholder = ({ title }) => (
  <div className="flex-center flex-col h-full animate-fade-in" style={{ height: 'calc(100vh - 150px)' }}>
    <h1 style={{ marginBottom: '20px' }}>{title} Screen</h1>
    <p className="text-secondary text-center">Implementation coming soon</p>
  </div>
);

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  if (!hasCompletedOnboarding) {
    return (
      <div className="app-container">
        <SmartOnboarding onComplete={() => setHasCompletedOnboarding(true)} />
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="page-content">
        <Routes>
          <Route path="/" element={<HealthDashboard />} />
          <Route path="/train" element={<HomeHub />} />
          <Route path="/fuel" element={<Placeholder title="Fuel" />} />
          <Route path="/restore" element={<Placeholder title="Restore" />} />
          <Route path="/lab" element={<Placeholder title="Lab" />} />
        </Routes>
      </div>
      <BottomNav />
    </div>
  );
}

export default App;
