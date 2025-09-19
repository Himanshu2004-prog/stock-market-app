import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import HomePage from './pages/HomePage';
import PortfolioPage from './pages/PortfolioPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [selectedTrades, setSelectedTrades] = useState([]);

  const handleLogin = (email, password) => {
    setUserData({ email, name: 'John Doe' });
    setIsLoggedIn(true);
  };

  const handleSignup = (formData) => {
    setUserData({ email: formData.email, name: formData.name });
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(null);
    setSelectedTrades([]);
  };

  const handleTradeSelection = (category, trade) => {
    const newTrade = { category, ...trade, id: Date.now() };
    setSelectedTrades([...selectedTrades, newTrade]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route 
          path="/login" 
          element={
            isLoggedIn ? 
            <Navigate to="/home" /> : 
            <LoginPage onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/signup" 
          element={
            isLoggedIn ? 
            <Navigate to="/home" /> : 
            <SignupPage onSignup={handleSignup} />
          } 
        />
        <Route 
          path="/home" 
          element={
            isLoggedIn ? 
            <HomePage 
              userData={userData}
              selectedTrades={selectedTrades}
              onTradeSelect={handleTradeSelection}
              onLogout={handleLogout}
            /> : 
            <Navigate to="/login" />
          } 
        />
        <Route 
          path="/portfolio" 
          element={
            isLoggedIn ? 
            <PortfolioPage 
              userData={userData}
              selectedTrades={selectedTrades}
              onLogout={handleLogout}
            /> : 
            <Navigate to="/login" />
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;