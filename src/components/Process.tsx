import React from 'react';
import { Users, Eye, Hammer, Sparkles } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: <Users className="w-16 h-16 text-sky-500" />,
      title: 'Design Consultation',
      description: 'We listen to your needs and create the perfect custom pool design tailored to your lifestyle.',
      step: '01'
    },
    {
      icon: <Eye className="w-16 h-16 text-sky-500" />,
      title: '3D Rendering & Approval',
      description: 'See your dream pool in stunning 3D detail before construction begins, ensuring every detail is perfect.',
      step: '02'
    },
    {
      icon: <Hammer className="w-16 h-16 text-sky-500" />,
      title: 'Construction',
      description: 'Our expert team brings your vision to life with precision, quality craftsmanship, and attention to detail.',
      step: '03'
    },
    {
      icon: <Sparkles className="w-16 h-16 text-sky-500" />,
      title: 'Final Touches',
      description: 'We complete your pool with custom landscaping, lighting, and finishing touches for the perfect result.',
      step: '04'
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">Our Proven Process</h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          From initial consultation to final installation, we guide you through every step 
          of creating your dream pool with transparency and expertise.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              <div className="bg-sky-50 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6 relative">
                {step.icon}
                <div className="absolute -top-2 -right-2 bg-sky-500 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-sky-200 transform -translate-y-1/2" style={{ width: 'calc(100% - 8rem)' }}></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;