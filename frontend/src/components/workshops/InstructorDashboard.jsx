import React, { useState } from 'react';
import { Check, X, Building } from 'lucide-react';

const mockPendingProposals = [
  {
    id: 101,
    title: 'Linux CLI & Administration',
    coordinator: 'Dr. Aarav Sharma',
    institution: 'VJTI Mumbai',
    date: 'Dec 05, 2026',
  },
  {
    id: 102,
    title: 'Advanced Python Networking',
    coordinator: 'Prof. Neha Gupta',
    institution: 'COEP Pune',
    date: 'Dec 12, 2026',
  }
];

const InstructorDashboard = () => {
  const [proposals, setProposals] = useState(mockPendingProposals);

  const handleAction = (id, action) => {
    // Mocking action removal
    setProposals(proposals.filter(p => p.id !== id));
    alert(`Proposal ${action} successfully!`);
  };

  return (
    <section id="dashboard" className="py-16 md:py-24 bg-dark-900 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
            Instructor Dashboard
          </h2>
          <p className="text-gray-400 text-lg">
            Review and manage pending workshop proposals.
          </p>
        </div>

        {proposals.length === 0 ? (
          <div className="bg-dark-800 rounded-xl p-8 border border-gray-700 text-center">
            <p className="text-gray-300 font-medium">All caught up! No pending proposals at the moment.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {proposals.map((proposal) => (
              <div 
                key={proposal.id} 
                className="bg-dark-800/80 rounded-xl p-5 md:p-6 border border-gray-700 flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                {/* Information */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {proposal.title}
                  </h3>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-300 flex items-center">
                      <span className="font-semibold text-gray-400 w-24">Date:</span> 
                      {proposal.date}
                    </p>
                    <p className="text-sm text-gray-300 flex items-baseline">
                      <span className="font-semibold text-gray-400 w-24">Coordinator:</span> 
                      {proposal.coordinator}
                    </p>
                    <p className="text-sm text-gray-300 flex items-center">
                      <span className="font-semibold text-gray-400 w-24 flex items-center gap-1">
                        <Building size={14} /> Center:
                      </span> 
                      {proposal.institution}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-row gap-3 md:flex-col shrink-0">
                  <button 
                    onClick={() => handleAction(proposal.id, 'accepted')}
                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-6 py-2 bg-green-600 hover:bg-green-500 text-white font-bold rounded-lg transition-colors focus:ring-4 focus:ring-green-500/30"
                    aria-label={`Accept proposal for ${proposal.title}`}
                  >
                    <Check size={18} className="mr-2" aria-hidden="true" />
                    Accept
                  </button>
                  <button 
                    onClick={() => handleAction(proposal.id, 'rejected')}
                    className="flex-1 inline-flex items-center justify-center min-h-[44px] px-6 py-2 bg-transparent border border-red-500 text-red-400 hover:bg-red-500 hover:text-white font-bold rounded-lg transition-colors focus:ring-4 focus:ring-red-500/30"
                    aria-label={`Reject proposal for ${proposal.title}`}
                  >
                    <X size={18} className="mr-2" aria-hidden="true" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default InstructorDashboard;
