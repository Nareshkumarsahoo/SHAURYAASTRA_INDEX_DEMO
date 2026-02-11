import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import SystemModules from './components/SystemModules';
import Mission from './components/Mission';
import Comparison from './components/Comparison';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import Profile from './pages/Profile';

const Dashboard = () => <div className="text-white pt-20 text-center">Dashboard (Coming Soon)</div>;

function App() {
  return (
    <Router>
      <div className="bg-deepVoid min-h-screen font-sans text-textPrimary selection:bg-holoBlue selection:text-black">
        <Navbar />

        <Routes>
          <Route path="/" element={
            <main>
              <Hero />
              <Features />
              <HowItWorks />
              <SystemModules />
              <Mission />
              <Comparison />
              <CallToAction />
              <Contact />
              <Footer />
            </main>
          } />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/emergency" element={<div className="text-red-500 pt-32 text-center text-3xl font-bold animate-pulse">EMERGENCY HELP TRIGGED</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
