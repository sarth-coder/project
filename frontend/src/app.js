import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import MechanicsList from './components/MechanicsList';
import MechanicDetail from './components/MechanicDetail';
import RegisterMechanic from './components/RegisterMechanic';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mechanics" element={<MechanicsList />} />
            <Route path="/mechanics/:id" element={<MechanicDetail />} />
            <Route path="/register" element={<RegisterMechanic />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;