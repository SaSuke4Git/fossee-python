import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-gray-100' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer">
            <div className="bg-brand-600 p-2 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <div>
              <span className="block font-bold text-xl tracking-tight text-brand-900 leading-none">
                FOSSEE
              </span>
              <span className="block text-xs font-medium text-gray-500 mt-1">
                IIT Bombay
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#workshops" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
              Workshops
            </a>
            <a href="#statistics" className="text-gray-600 hover:text-brand-600 font-medium transition-colors">
              Statistics
            </a>
            <div className="h-5 w-px bg-gray-200"></div>
            <a 
              href="/workshop/login/" 
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 border border-transparent font-medium rounded-lg text-white bg-brand-600 hover:bg-brand-700 transition-colors shadow-sm"
            >
              Login/Register
            </a>
          </nav>

          {/* Mobile Menu Button - min 44x44 target */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-md text-gray-600 hover:text-brand-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500 transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-64 border-t border-gray-100 opacity-100' : 'max-h-0 opacity-0'
        } bg-white shadow-inner`}
      >
        <div className="px-4 py-4 space-y-2">
          <a
            href="#workshops"
            className="block min-h-[44px] px-3 py-2 border-l-4 border-transparent hover:border-brand-600 text-base font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-all"
          >
            Workshops
          </a>
          <a
            href="#statistics"
            className="block min-h-[44px] px-3 py-2 border-l-4 border-transparent hover:border-brand-600 text-base font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-all"
          >
            Statistics
          </a>
          <div className="pt-4 mt-2 border-t border-gray-100">
            <a
              href="/workshop/login/"
              className="flex w-full items-center justify-center min-h-[44px] px-4 py-2 border border-brand-600 text-base font-medium rounded-md text-brand-700 bg-white hover:bg-brand-50 transition-colors"
            >
              Login/Register
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
