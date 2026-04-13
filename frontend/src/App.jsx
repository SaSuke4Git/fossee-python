import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import WorkshopList from './components/workshops/WorkshopList';
import ProposeForm from './components/workshops/ProposeForm';
import InstructorDashboard from './components/workshops/InstructorDashboard';
import IndiaMap from './components/stats/IndiaMap';
import Charts from './components/stats/Charts';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <Navbar />
      <Hero />
      <main>
        {/* Statistics Section */}
        <section id="statistics" className="py-16 md:py-24 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                Platform Impact
              </h2>
              <p className="mt-4 text-lg text-gray-600 max-w-2xl">
                Visualizing our mission to empower education across the nation.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <IndiaMap />
              <Charts />
            </div>
          </div>
        </section>

        <WorkshopList />
        <ProposeForm />
        <InstructorDashboard />
      </main>
    </div>
  );
}

export default App;
