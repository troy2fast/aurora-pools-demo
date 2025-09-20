import React, { useEffect } from 'react';
import { ArrowLeft, RefreshCw, DollarSign, Sparkles, CheckCircle, Palette, Hammer, Mountain } from 'lucide-react';
import Header from '../Header';

interface PoolRenovationProps {
  onBack: () => void;
  onGetEstimate: () => void;
  onServiceSelect: (servicePage: string) => void;
}

const PoolRenovation: React.FC<PoolRenovationProps> = ({ onBack, onGetEstimate, onServiceSelect }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: <RefreshCw className="w-8 h-8 text-sky-500" />,
      title: "Bring New Life to Your Pool",
      description: "Revamp an old pool with modern features and finishes, making it look new again. Our renovation services can completely transform your pool's appearance, functionality, and efficiency with updated materials, equipment, and design elements.",
      impact: "Transform a 20+ year old pool to look brand new"
    },
    {
      icon: <DollarSign className="w-8 h-8 text-sky-500" />,
      title: "Reduce Maintenance Costs",
      description: "Update your pool with energy-efficient features to reduce future operating costs. New equipment, automation systems, and modern finishes can cut your monthly pool maintenance expenses significantly while improving performance.",
      impact: "Reduce monthly operating costs by up to 40%"
    },
    {
      icon: <Sparkles className="w-8 h-8 text-sky-500" />,
      title: "Increase Enjoyment and Value",
      description: "Enjoy your pool to the fullest with the latest in design and technology. Modern renovations not only enhance your daily pool experience but also significantly increase your property value and market appeal.",
      impact: "Increase property value by 10-15% with comprehensive renovation"
    }
  ];

  const renovationServices = [
    { service: "Pool Resurfacing", description: "New plaster, pebble, or tile finishes", timeframe: "1-2 weeks" },
    { service: "Equipment Upgrades", description: "Energy-efficient pumps, heaters, and automation", timeframe: "2-3 days" },
    { service: "Tile & Coping Replacement", description: "Modern waterline tile and pool coping", timeframe: "3-5 days" },
    { service: "Lighting Upgrades", description: "LED pool and landscape lighting systems", timeframe: "1-2 days" },
    { service: "Water Features", description: "Fountains, waterfalls, and spa additions", timeframe: "1-2 weeks" },
    { service: "Deck Renovation", description: "Pool deck resurfacing and expansion", timeframe: "1-2 weeks" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onGetEstimate={onGetEstimate} onNavigateHome={onBack} />
      
      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-r from-sky-600 to-sky-800 text-white">
          <div className="max-w-6xl mx-auto px-4">
            <button
              onClick={onBack}
              className="flex items-center text-sky-200 hover:text-white transition-colors duration-300 mb-6"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Services
            </button>
            
            <div className="text-center">
              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight animate-pulse">
                Refresh Your Pool with Our Expert Renovation Services
              </h1>
              <p className="text-xl mb-8 opacity-90 animate-fade-in">
                Transform your outdated pool into a modern masterpiece with our comprehensive renovation services
              </p>
              <button
                onClick={onGetEstimate}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounce"
              >
                Request a Renovation Consultation Today
              </button>
            </div>
          </div>
        </section>

        {/* Service Description */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Pool Renovation Expertise</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                Aurora Pools specializes in transforming tired, outdated pools into stunning modern retreats. Our renovation process begins with a comprehensive assessment of your pool's current condition, followed by a detailed plan to address both aesthetic and functional improvements. Whether your pool needs a simple resurfacing or a complete makeover, we have the expertise to deliver exceptional results.
              </p>
              <p>
                Our renovation services include everything from updating pool finishes and equipment to adding modern features like LED lighting, water features, and automation systems. We work with you to create a renovation plan that fits your budget and timeline while maximizing the impact on your pool's appearance, efficiency, and enjoyment. The result is a pool that looks and functions like new, often exceeding the performance of your original installation.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Renovate Your Pool?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    {benefit.icon}
                    <h3 className="text-xl font-bold text-gray-800 ml-3">{benefit.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  <div className="bg-sky-50 p-3 rounded-lg">
                    <p className="text-sky-700 font-semibold text-sm">Impact: {benefit.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Renovation Services */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Renovation Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {renovationServices.map((service, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{service.service}</h3>
                  <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                  <div className="flex items-center text-sky-600">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span className="text-sm font-semibold">{service.timeframe}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Before/After Transformations */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Amazing Transformations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/1078981/pexels-photo-1078981.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Before Renovation" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      Before
                    </div>
                  </div>
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=400" alt="After Renovation" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      After
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800">Austin Pool Complete Makeover</h4>
                  <p className="text-gray-600 text-sm">New plaster, tile, equipment, and LED lighting</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Before Renovation" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      Before
                    </div>
                  </div>
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg?auto=compress&cs=tinysrgb&w=400" alt="After Renovation" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      After
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800">Dallas Pool & Spa Addition</h4>
                  <p className="text-gray-600 text-sm">Added spa, water features, and modern finishes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Renovation Process */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Renovation Process</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-sky-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">
                  1
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Initial Assessment</h3>
                  <p className="text-gray-600">Comprehensive evaluation of your pool's current condition and your renovation goals.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-sky-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">
                  2
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Custom Renovation Plan</h3>
                  <p className="text-gray-600">Detailed proposal with timeline, materials, and cost breakdown tailored to your budget.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-sky-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">
                  3
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Professional Execution</h3>
                  <p className="text-gray-600">Expert renovation work with minimal disruption to your daily routine.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-8 h-8 bg-sky-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4 mt-1">
                  4
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Final Inspection & Startup</h3>
                  <p className="text-gray-600">Complete system testing and pool startup with comprehensive warranty coverage.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Services Navigation */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Explore Our Other Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <button
                onClick={() => onServiceSelect('custom-pool-design')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <Palette className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Custom Pool Design</h3>
                <p className="text-gray-600 text-sm">Personalized pool designs for your lifestyle</p>
              </button>
              <button
                onClick={() => onServiceSelect('pool-construction')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <Hammer className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Pool Construction</h3>
                <p className="text-gray-600 text-sm">Professional construction for lasting quality</p>
              </button>
              <button
                onClick={() => onServiceSelect('hardscape-landscaping')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <Mountain className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Hardscape & Landscaping</h3>
                <p className="text-gray-600 text-sm">Complete outdoor environment design</p>
              </button>
              <button
                onClick={() => onServiceSelect('masonry-outdoor-features')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <Sparkles className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Masonry & Outdoor Features</h3>
                <p className="text-gray-600 text-sm">Expert stonework and outdoor features</p>
              </button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-gradient-to-r from-sky-600 to-sky-800 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Pool?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can renovate your pool to exceed your expectations.
            </p>
            <button
              onClick={onGetEstimate}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Request a Renovation Consultation Today
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PoolRenovation;