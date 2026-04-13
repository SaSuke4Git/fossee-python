import React, { useState } from 'react';
import { Send } from 'lucide-react';

const ProposeForm = () => {
  const [formData, setFormData] = useState({
    date: '',
    type: '',
    requests: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted! (Mock functionality)');
  };

  return (
    <section id="propose" className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Propose a Workshop
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Coordinators can select preferred dates and topics for their institution.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border text-left border-gray-100 shadow-xl shadow-brand-900/5 rounded-2xl p-6 md:p-8 space-y-6">
          
          {/* Workshop Type */}
          <div className="space-y-2">
            <label htmlFor="workshop-type" className="block text-sm font-bold text-gray-700">
              Workshop Type <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <select
              id="workshop-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              aria-required="true"
              className="block w-full min-h-[44px] rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all cursor-pointer bg-white"
            >
              <option value="" disabled>Select a technology...</option>
              <option value="python">Python</option>
              <option value="linux">Linux</option>
              <option value="scilab">Scilab</option>
              <option value="openfoam">OpenFOAM</option>
              <option value="django">Django</option>
            </select>
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <label htmlFor="workshop-date" className="block text-sm font-bold text-gray-700">
              Proposed Date <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              type="date"
              id="workshop-date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              aria-required="true"
              className="block w-full min-h-[44px] rounded-lg border border-gray-300 px-4 py-2 text-gray-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all"
            />
          </div>

          {/* Special Requests */}
          <div className="space-y-2">
            <label htmlFor="special-requests" className="block text-sm font-bold text-gray-700">
              Special Requests (Optional)
            </label>
            <textarea
              id="special-requests"
              name="requests"
              value={formData.requests}
              onChange={handleChange}
              rows="4"
              placeholder="Any specific focus areas or requirements?"
              className="block w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 focus:outline-none transition-all resize-y"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="pt-2 pb-safe">
            <button
              type="submit"
              className="flex w-full items-center justify-center min-h-[56px] px-8 py-3 text-lg font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 active:bg-brand-800 focus:ring-4 focus:ring-brand-500/30 transition-all shadow-md"
            >
              Submit Proposal
              <Send className="ml-2 h-5 w-5" />
            </button>
          </div>
          
        </form>
      </div>
    </section>
  );
};

export default ProposeForm;
