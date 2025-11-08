import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WelcomeScreen from './views/Welcome';
import LoginScreen from './views/Login';
import RegistrationScreen from './views/Registration';
import MatchmakingScreen from './views/Matchmaking';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WelcomeScreen />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegistrationScreen />} />
        <Route path="/discover" element={<MatchmakingScreen />} />
      </Routes>
    </Router>
  );
};

export default App;