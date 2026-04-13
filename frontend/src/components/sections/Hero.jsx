import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-20 md:pt-24 md:pb-32">
      {/* Decorative background blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -right-[10%] w-[800px] h-[800px] rounded-full bg-brand-50 blur-[120px] opacity-80" />
        <div className="absolute bottom-[10%] -left-[10%] w-[600px] h-[600px] rounded-full bg-blue-50/60 blur-[100px] opacity-70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        {/* Subtle top pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-semibold mb-8 hover:bg-brand-100 transition-colors">
          <Sparkles size={16} className="text-brand-600" />
          Join the Learning Revolution
        </div>
        
        {/* Main Header (h1) */}
        <h1 className="w-full md:max-w-4xl text-5xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-dark-900 via-dark-800 to-gray-600 tracking-tight leading-[1.1] mb-6">
          Empowering Education<br className="hidden sm:block" /> through <span className="text-brand-600">Open Source</span> Workshops
        </h1>
        
        {/* Subtitle - constrained width on desktop */}
        <p className="w-full md:max-w-2xl text-lg sm:text-xl text-gray-600 mb-10 leading-relaxed font-medium">
          Connect with expert instructors or propose new workshops to bring high-quality, open-source technological training directly to your institution.
        </p>
        
        {/* CTA Buttons - vertical stacking on mobile */}
        <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 sm:gap-6">
          <a 
            href="#workshops"
            className="inline-flex items-center justify-center min-h-[56px] px-8 py-3 text-lg font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-500/30 transition-all active:scale-[0.98]"
          >
            Explore Workshops
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a 
            href="#propose"
            className="inline-flex items-center justify-center min-h-[56px] px-8 py-3 text-lg font-bold rounded-xl text-brand-900 bg-white border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all active:scale-[0.98]"
          >
            Propose a Workshop
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
