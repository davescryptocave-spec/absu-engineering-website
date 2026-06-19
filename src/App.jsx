// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public Components

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdmissionsPage from './pages/AdmissionsPage';
import DepartmentsPage from './pages/DepartmentsPage/DepartmentsPage';

import AdminLogin from './adminSection/AdminLogin';



function App() {
  return (
    <>
      <Router>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
        
        </Routes>
      </Router>
    </>
  );
}

export default App;