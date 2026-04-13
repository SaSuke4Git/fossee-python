import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import WorkshopList from './components/workshops/WorkshopList';
import ProposeForm from './components/workshops/ProposeForm';
import InstructorDashboard from './components/workshops/InstructorDashboard';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <Hero />
      <main>
        <WorkshopList />
        <ProposeForm />
        <InstructorDashboard />
      </main>
    </div>
  );
}

export default App;
