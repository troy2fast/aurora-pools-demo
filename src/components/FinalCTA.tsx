import React from 'react';

interface FinalCTAProps {
  onRequestConsultation: () => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onRequestConsultation }) => {
  return (
    <section className="py-16 bg-gradient-to-r from-sky-600 to-sky-800 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Make Your Dream Pool a Reality?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Let's get started today with a free, no-obligation consultation. 
          Our experts are ready to bring your vision to life.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={onRequestConsultation}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Request Your Free Consultation
          </button>
          <div className="flex items-center text-lg">
            <span className="mr-2">📞</span>
            <span>512-217-7644</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm opacity-80">
          <div className="flex items-center">
            <span className="w-2 h-2 bg-sky-300 rounded-full mr-2"></span>
            Free Consultation
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-sky-300 rounded-full mr-2"></span>
            No Obligation
          </div>
          <div className="flex items-center">
            <span className="w-2 h-2 bg-sky-300 rounded-full mr-2"></span>
            Licensed & Insured
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;