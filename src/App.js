import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudioMMWebsite from './StudioMMWebsite';
import MaybeMarsMenu from './MaybeMarsMenu';
import EventsPage from './EventsPage';
import MaybeMarsReservation from './Reservation';
import MaybeMarsContact from './Contact';
import StaffDashboard from './StaffDashboard';



const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StudioMMWebsite />} />
        <Route path="/menu" element={<MaybeMarsMenu />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/reservation" element={<MaybeMarsReservation />} />
        <Route path="/contact" element={<MaybeMarsContact />} />
        <Route path="/staff" element={<StaffDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;

