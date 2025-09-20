import React from 'react';
import { Palette, Hammer, RefreshCw, Mountain, Lightbulb } from 'lucide-react';

interface ServicesProps {
  onServiceSelect: (servicePage: string) => void;
}

const Services: React.FC<ServicesProps> = ({ onServiceSelect }) => {
  const services = [
    {
      icon: <Palette className="w-12 h-12 text-sky-500" />,
      title: 'Custom Pool Design',
      description: 'Create a pool tailored to your style and needs with our expert design team.',
      pageId: 'custom-pool-design'
    },
    {
      icon: <Hammer className="w-12 h-12 text-sky-500" />,
      title: 'Pool Construction',
      description: 'From concept to completion, we bring your dream pool to life with precision.',
      pageId: 'pool-construction'
    },
    {
      icon: <RefreshCw className="w-12 h-12 text-sky-500" />,
      title: 'Pool Renovation',
      description: 'Transform your existing pool into something extraordinary with modern upgrades.',
      pageId: 'pool-renovation'
    },
    {
      icon: <Mountain className="w-12 h-12 text-sky-500" />,
      title: 'Hardscape & Landscaping',
      description: 'Enhance your pool with custom landscaping and outdoor features that complement your design.',
      pageId: 'hardscape-landscaping'
    },
    {
      icon: <Mountain className="w-12 h-12 text-sky-500" />,
      title: 'Masonry & Outdoor Features',
      description: 'Elegant stonework and finishes to complement your pool design with lasting beauty.',
      pageId: 'masonry-outdoor-features'
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
                <button 
                  onClick={() => onServiceSelect(service.pageId)}
                  className="mt-4 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
                >
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;