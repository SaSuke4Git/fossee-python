import React from 'react';
import WorkshopCard from './WorkshopCard';

const mockWorkshops = [
  {
    id: 1,
    title: 'Python for Data Science',
    coordinator: 'Dr. Aarav Sharma',
    date: 'Oct 15, 2026',
    time: '10:00 AM - 4:00 PM',
    status: 'Approved',
  },
  {
    id: 2,
    title: 'Linux Programming & Setup',
    coordinator: 'Prof. Neha Gupta',
    date: 'Oct 20, 2026',
    time: '9:00 AM - 1:00 PM',
    status: 'Pending',
  },
  {
    id: 3,
    title: 'Advanced Django Architecture',
    coordinator: 'Rahul Desai',
    date: 'Nov 02, 2026',
    time: '11:00 AM - 3:00 PM',
    status: 'Postponed',
  },
  {
    id: 4,
    title: 'OpenFOAM Basics',
    coordinator: 'Dr. Vikram Patel',
    date: 'Nov 14, 2026',
    time: '9:00 AM - 5:00 PM',
    status: 'Approved',
  }
];

const WorkshopList = () => {
  return (
    <section id="workshops" className="py-16 md:py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Upcoming Workshops
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl">
            Browse our catalog of scheduled open source technological training sessions across the nation.
          </p>
        </div>

        {/* CSS Grid: 1 col on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {mockWorkshops.map((workshop) => (
            <WorkshopCard key={workshop.id} workshop={workshop} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default WorkshopList;
