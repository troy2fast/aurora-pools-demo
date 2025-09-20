import React from 'react';

interface LeadGenerationProps {
  onRequestConsultation: () => void;
}

const LeadGeneration: React.FC<LeadGenerationProps> = ({ onRequestConsultation }) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-6">
          Building Your Dream Pool Shouldn't Be Complicated
        </h2>
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          At Aurora Pools, we handle every step from design to construction, ensuring a seamless, 
          stress-free experience. Our expert team transforms your vision into reality with precision 
          and unmatched craftsmanship.
        </p>
        <button 
          onClick={onRequestConsultation}
          className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Request Your Free Consultation
        </button>
      </div>
    </section>
  );
};

export default LeadGeneration;