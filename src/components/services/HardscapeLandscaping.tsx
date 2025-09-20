import React, { useEffect } from 'react';
import { ArrowLeft, Mountain, Home, TrendingUp, CheckCircle, Palette, Hammer, RefreshCw, Sparkles } from 'lucide-react';
import Header from '../Header';

interface HardscapeLandscapingProps {
  onBack: () => void;
  onGetEstimate: () => void;
  onServiceSelect: (servicePage: string) => void;
}

const HardscapeLandscaping: React.FC<HardscapeLandscapingProps> = ({ onBack, onGetEstimate, onServiceSelect }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: <Home className="w-8 h-8 text-sky-500" />,
      title: "Enhance Your Outdoor Living Area",
      description: "Create a functional and beautiful outdoor space that complements your pool and home. Our hardscaping and landscaping services extend your living space outdoors, providing areas for dining, entertaining, and relaxation that seamlessly integrate with your pool design.",
      impact: "Increase usable outdoor space by up to 60%"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-sky-500" />,
      title: "Increase Property Value",
      description: "A beautifully landscaped and hardscaped yard can boost your property's curb appeal and value significantly. Professional outdoor design creates lasting appeal that attracts buyers and enhances your home's marketability.",
      impact: "Increase property value by 12-18% with comprehensive landscaping"
    },
    {
      icon: <Mountain className="w-8 h-8 text-sky-500" />,
      title: "Low-Maintenance Solutions",
      description: "We offer designs that reduce maintenance while enhancing beauty and functionality. Our plant selections and hardscape materials are chosen for Texas climate conditions, ensuring your outdoor space looks great year-round with minimal upkeep.",
      impact: "Reduce landscape maintenance time by up to 50%"
    }
  ];

  const services = [
    {
      category: "Hardscaping",
      items: [
        "Custom patios and decking",
        "Outdoor kitchens and fire features",
        "Retaining walls and terracing",
        "Walkways and pathways",
        "Pergolas and shade structures"
      ]
    },
    {
      category: "Landscaping",
      items: [
        "Native Texas plant selection",
        "Irrigation system design",
        "Outdoor lighting design",
        "Privacy screening and windbreaks",
        "Seasonal color planning"
      ]
    },
    {
      category: "Water Features",
      items: [
        "Natural stone waterfalls",
        "Decorative fountains",
        "Stream and pond features",
        "Spillover spas",
        "Rain curtains and water walls"
      ]
    }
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
                Transform Your Outdoor Space with Expert Hardscaping & Landscaping
              </h1>
              <p className="text-xl mb-8 opacity-90 animate-fade-in">
                Create the perfect outdoor environment that complements your pool and enhances your lifestyle
              </p>
              <button
                onClick={onGetEstimate}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounce"
              >
                Get a Hardscaping & Landscaping Quote Today
              </button>
            </div>
          </div>
        </section>

        {/* Service Description */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Complete Outdoor Environment Design</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                Aurora Pools' hardscaping and landscaping services create cohesive outdoor environments that perfectly complement your pool and enhance your property's natural beauty. Our design approach considers the unique characteristics of Texas climate and terrain, incorporating native plants, durable materials, and sustainable practices that thrive in our local conditions.
              </p>
              <p>
                From elegant stone patios and outdoor kitchens to lush landscaping and water features, we create outdoor spaces that extend your home's living area and provide year-round enjoyment. Our experienced team works closely with you to design and install hardscape and landscape elements that reflect your style, meet your functional needs, and increase your property's value while requiring minimal maintenance.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Invest in Professional Hardscaping & Landscaping?</h2>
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

        {/* Services Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Hardscaping & Landscaping Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{service.category}</h3>
                  <div className="space-y-2">
                    {service.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Design Process</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Site Analysis & Consultation</h3>
                  <p className="text-gray-600">We assess your property's unique characteristics, including soil conditions, drainage, sun exposure, and existing features to create the optimal design plan.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Custom Design Development</h3>
                  <p className="text-gray-600">Our designers create detailed plans that integrate hardscape and landscape elements with your pool design, ensuring a cohesive and functional outdoor environment.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Material Selection & Planning</h3>
                  <p className="text-gray-600">We help you choose materials and plants that complement your home's style, suit Texas climate conditions, and meet your maintenance preferences.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Professional Installation</h3>
                  <p className="text-gray-600">Our skilled crews install all hardscape and landscape elements with precision and attention to detail, ensuring lasting beauty and functionality.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Gallery */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="relative overflow-hidden rounded-lg shadow-lg group">
                <img
                  src="https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Outdoor Kitchen & Pool"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-lg font-semibold">Outdoor Kitchen & Entertainment Area</h3>
                    <p className="text-sm">Austin Hill Country Home</p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg shadow-lg group">
                <img
                  src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Natural Stone Waterfall"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-lg font-semibold">Natural Stone Waterfall</h3>
                    <p className="text-sm">Dallas Luxury Residence</p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg shadow-lg group">
                <img
                  src="https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Tropical Landscaping"
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-end">
                  <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-lg font-semibold">Tropical Pool Landscaping</h3>
                    <p className="text-sm">Houston Modern Home</p>
                  </div>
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
                onClick={() => onServiceSelect('pool-renovation')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <RefreshCw className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Pool Renovation</h3>
                <p className="text-gray-600 text-sm">Transform your existing pool</p>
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
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Outdoor Space?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let's create the perfect hardscape and landscape design to complement your pool and enhance your lifestyle.
            </p>
            <button
              onClick={onGetEstimate}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get a Hardscaping & Landscaping Quote Today
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HardscapeLandscaping;