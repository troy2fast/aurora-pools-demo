import React, { useEffect } from 'react';
import { ArrowLeft, Hammer, Clock, TrendingUp, CheckCircle, Palette, RefreshCw, Mountain, Sparkles } from 'lucide-react';
import Header from '../Header';

interface PoolConstructionProps {
  onBack: () => void;
  onGetEstimate: () => void;
  onServiceSelect: (servicePage: string) => void;
}

const PoolConstruction: React.FC<PoolConstructionProps> = ({ onBack, onGetEstimate, onServiceSelect }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: <Hammer className="w-8 h-8 text-sky-500" />,
      title: "Quality Construction for Long-Term Enjoyment",
      description: "Built to last with high-quality materials and expert craftsmanship. We use only premium materials including steel rebar reinforcement, high-grade concrete, and durable finishes that withstand Texas weather conditions for decades of enjoyment.",
      impact: "25+ year lifespan with minimal maintenance requirements"
    },
    {
      icon: <Clock className="w-8 h-8 text-sky-500" />,
      title: "Timely Completion",
      description: "Enjoy your pool in as little as 8 weeks with our streamlined construction process. Our experienced crews work efficiently while maintaining the highest quality standards, keeping your project on schedule and within budget.",
      impact: "Complete pool construction in 8-12 weeks on average"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-sky-500" />,
      title: "Increase Your Property's Value",
      description: "A professionally constructed pool can add significant value to your property. Our construction methods and attention to detail ensure your pool becomes a valuable asset that enhances your home's marketability and appeal.",
      impact: "Increase your home's value by 15-20% with professional construction"
    }
  ];

  const constructionPhases = [
    { phase: "Excavation & Site Prep", duration: "1-2 days", description: "Precise excavation and utility marking" },
    { phase: "Steel & Plumbing", duration: "2-3 days", description: "Rebar installation and plumbing rough-in" },
    { phase: "Concrete Shell", duration: "1 day", description: "Gunite or shotcrete application" },
    { phase: "Tile & Coping", duration: "3-5 days", description: "Waterline tile and pool coping installation" },
    { phase: "Equipment Installation", duration: "2-3 days", description: "Pump, filter, and automation systems" },
    { phase: "Final Finishes", duration: "1-2 weeks", description: "Plaster, startup, and final inspection" }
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
                Professional Pool Construction for Lasting Quality
              </h1>
              <p className="text-xl mb-8 opacity-90 animate-fade-in">
                Expert craftsmanship and premium materials for pools built to last generations
              </p>
              <button
                onClick={onGetEstimate}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounce"
              >
                Get Your Construction Quote Today
              </button>
            </div>
          </div>
        </section>

        {/* Service Description */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Pool Construction Excellence</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                Aurora Pools brings over a decade of pool construction expertise to every project. Our construction process begins with precise excavation and continues through each phase with meticulous attention to detail. We use only the highest quality materials, including steel rebar reinforcement, premium concrete mixes, and durable finishes specifically chosen for Texas climate conditions.
              </p>
              <p>
                Our experienced construction crews are fully licensed and insured, ensuring your project meets all local building codes and safety standards. From the initial excavation to the final startup, we maintain open communication with our clients, providing regular updates and addressing any questions throughout the construction process. The result is a beautifully constructed pool that will provide decades of enjoyment for your family.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Choose Aurora Pool Construction?</h2>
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

        {/* Construction Timeline */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Construction Timeline</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {constructionPhases.map((phase, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg relative">
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-sky-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{phase.phase}</h3>
                  <p className="text-sky-600 font-semibold text-sm mb-2">{phase.duration}</p>
                  <p className="text-gray-600 text-sm">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Standards */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Quality Standards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6">Premium Materials</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Grade 60 steel rebar reinforcement</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">4000 PSI concrete minimum</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Premium plaster finishes</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Energy-efficient equipment</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6">Construction Excellence</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Licensed and insured crews</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Code compliance guaranteed</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Daily progress updates</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Comprehensive warranty</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Construction Gallery */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Construction in Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="https://images.pexels.com/photos/1078981/pexels-photo-1078981.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Excavation Phase"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Excavation & Steel</h3>
                  <p className="text-white/80 text-sm">Precision excavation and rebar installation</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="https://images.pexels.com/photos/2016573/pexels-photo-2016573.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Concrete Shell"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Concrete Shell</h3>
                  <p className="text-white/80 text-sm">Gunite application and shaping</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Finished Pool"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-white font-semibold">Final Result</h3>
                  <p className="text-white/80 text-sm">Beautiful finished pool ready for enjoyment</p>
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
                onClick={() => onServiceSelect('pool-renovation')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <RefreshCw className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Pool Renovation</h3>
                <p className="text-gray-600 text-sm">Transform your existing pool</p>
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
            <h2 className="text-4xl font-bold mb-6">Ready to Start Construction?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let's build your dream pool with the quality and craftsmanship you deserve.
            </p>
            <button
              onClick={onGetEstimate}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Your Pool Construction Quote Today
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PoolConstruction;