import React from 'react';

interface HeroProps {
  onStartDesign: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartDesign }) => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Transform Your Backyard into a <span className="text-sky-300">Personal Paradise</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Custom Pools Designed to Elevate Your Outdoor Living Experience
        </p>
        <button 
          onClick={onStartDesign}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg mb-6"
        >
          Start Your Dream Pool Design
        </button>
        
        {/* Trust Elements */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm opacity-80">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-sky-300 rounded-full mr-2"></span>
            Certified Pool Builder
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-sky-300 rounded-full mr-2"></span>
            Licensed & Insured
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-sky-300 rounded-full mr-2"></span>
            10+ Years Experience
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;