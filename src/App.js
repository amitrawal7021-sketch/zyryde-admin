import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Drivers from './pages/Drivers';
import RentTracker from './pages/RentTracker';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Drivers />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/rent-tracker" element={<RentTracker />} />
      </Routes>
    </Router>
  );
}

export default App;