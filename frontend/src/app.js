import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/navbar';
import Home from './components/home';
import MechanicsList from './components/mechanicsList';
import MechanicDetail from './components/mechanicDetail';
import RegisterMechanic from './components/RegisterMechanic';
import './app.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mechanics" element={<MechanicsList />} />
          <Route path="/mechanic/:id" element={<MechanicDetail />} />
          <Route path="/register-mechanic" element={<RegisterMechanic />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;