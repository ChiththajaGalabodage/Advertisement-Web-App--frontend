import React, { useState } from 'react';
import { ChevronDown, Menu, X, Plus } from 'lucide-react';
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-8">
            <div className="flex-shrink-0 flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-2.5 rounded-xl shadow-lg">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-2xl font-bold text-gray-800 tracking-tight">Adlisting</span>
            </div>
            
            {/* Currency and Language Dropdowns - Desktop */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => setCurrencyOpen(!currencyOpen)}
                  className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-200 bg-gray-50 hover:bg-gray-100"
                >
                  <span className="font-medium">INR</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${currencyOpen ? 'rotate-180' : ''}`} />
                </button>
                {currencyOpen && (
                  <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">INR</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">USD</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">EUR</a>
                  </div>
                )}
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setLanguageOpen(!languageOpen)}
                  className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-200 bg-gray-50 hover:bg-gray-100"
                >
                  <span className="font-medium">English</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${languageOpen ? 'rotate-180' : ''}`} />
                </button>
                {languageOpen && (
                  <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-10">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">English</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Hindi</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Tamil</a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
      <div className="flex items-center space-x-1">
        <Link
          to="./home"
          className="text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-50"
        >
          Home
        </Link>

        <Link
          to="./ViewAds"
          className="text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-50"
        >
          View Ads
        </Link>

        <Link
          to="./blogs"
          className="text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-50"
        >
          Blogs
        </Link>

        <Link
          to="./pricing"
          className="text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-50"
        >
          Pricing Plan
        </Link>

        <Link
          to="./contact"
          className="text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-50"
        >
          Contact
        </Link>

        <Link
          to="./login"
          className="text-gray-700 hover:text-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-blue-50"
        >
          Login
        </Link>
      </div>
    </div>

          {/* Post Ad Button and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button className="bg-gradient-to-r from-gray-900 to-black text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:from-black hover:to-gray-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Post Ad</span>
            </button>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="text-gray-500 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-lg transition-colors duration-200"
                aria-label="Toggle mobile menu"
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2 bg-gray-50 border-t border-gray-200">
          {/* Mobile Currency and Language */}
          <div className="flex space-x-2 mb-4">
            <button className="flex items-center space-x-2 text-sm text-gray-600 px-3 py-2 rounded-lg border border-gray-200 bg-white">
              <span>INR</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center space-x-2 text-sm text-gray-600 px-3 py-2 rounded-lg border border-gray-200 bg-white">
              <span>English</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          
          {/* Mobile Navigation Links */}
          <a href="./home" className="block text-gray-700 hover:text-blue-600 hover:bg-white px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200">
            Home
          </a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 hover:bg-white px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200">
            View Ads
          </a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 hover:bg-white px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200">
            Blogs
          </a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 hover:bg-white px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200">
            Pricing Plan
          </a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 hover:bg-white px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200">
            Contact
          </a>
          <a href="#" className="block text-gray-700 hover:text-blue-600 hover:bg-white px-4 py-3 rounded-lg text-sm font-medium transition-colors duration-200">
            Login
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;