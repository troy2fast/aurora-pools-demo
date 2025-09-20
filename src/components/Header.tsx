import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onGetEstimate: () => void;
  onNavigateHome?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onGetEstimate, onNavigateHome }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogoClick = () => {
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      // If no navigation handler provided, scroll to home section
      const homeSection = document.getElementById('home');
      if (homeSection) {
        homeSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <button onClick={handleLogoClick} className="text-2xl font-bold text-sky-600 hover:text-sky-700 transition-all duration-500 transform hover:scale-105 cursor-pointer animate-pulse">
              Aurora Pools
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">Home</a>
            <a href="#about" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">About Us</a>
            <a href="#services" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">Services</a>
            <a href="#gallery" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">Gallery</a>
            <a href="#financing" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">Financing</a>
            <a href="#blog" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">Blog</a>
            <a href="#contact" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium">Contact</a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={onGetEstimate}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get a Free Estimate
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 hover:text-sky-600 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>Home</a>
              <a href="#about" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>About Us</a>
              <a href="#services" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>Services</a>
              <a href="#gallery" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>Gallery</a>
              <a href="#financing" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>Financing</a>
              <a href="#blog" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>Blog</a>
              <a href="#contact" className="text-gray-700 hover:text-sky-600 transition-colors duration-300 font-medium" onClick={toggleMenu}>Contact</a>
              <button 
                onClick={() => {
                  onGetEstimate();
                  toggleMenu();
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300 text-left"
              >
                Get a Free Estimate
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;