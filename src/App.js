import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import LoginPage from './components/Auth/LoginPage';
import MainDashboard from './components/Dashboard/MainDashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <div className="App">
      {!isAuthenticated ? (
        <LoginPage onLogin={handleLogin} />
      ) : (
        <MainDashboard user={user} onLogout={handleLogout} />
      )}
      <Analytics />
    </div>
  );
}

export default App;