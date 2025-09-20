import React, { useEffect } from 'react';
import { ArrowLeft, Palette, Home, TrendingUp, CheckCircle, Hammer, RefreshCw, Mountain, Sparkles } from 'lucide-react';
import Header from '../Header';

interface CustomPoolDesignProps {
  onBack: () => void;
  onGetEstimate: () => void;
  onServiceSelect: (servicePage: string) => void;
}

const CustomPoolDesign: React.FC<CustomPoolDesignProps> = ({ onBack, onGetEstimate, onServiceSelect }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: <Palette className="w-8 h-8 text-sky-500" />,
      title: "Tailored to Your Lifestyle",
      description: "We create pool designs that are personalized to fit your preferences, whether you're looking for a relaxing oasis or an entertainment hub. From sleek and modern to tropical and luxurious, your pool will reflect your personality and complement your home's architecture.",
      impact: "A unique design that enhances your daily living experience"
    },
    {
      icon: <Home className="w-8 h-8 text-sky-500" />,
      title: "Maximize Space and Functionality",
      description: "Our design experts ensure your pool fits seamlessly into your landscape, making the best use of available space while offering the functionality you need. We consider sun exposure, privacy, and traffic flow to create the perfect layout.",
      impact: "Increase backyard usability by up to 40% with optimized design"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-sky-500" />,
      title: "Boost Property Value",
      description: "A custom-designed pool increases your home's curb appeal and overall market value. Our designs are created with both current enjoyment and future resale value in mind, using timeless elements that appeal to buyers.",
      impact: "Increase your home's value by up to 20% with a stunning pool design"
    }
  ];

  const designProcess = [
    "Initial consultation and site assessment",
    "3D design rendering and visualization",
    "Material and feature selection",
    "Final design approval and permitting"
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
                Design Your Dream Pool with Aurora's Custom Pool Designs
              </h1>
              <p className="text-xl mb-8 opacity-90 animate-fade-in">
                Transform your backyard vision into reality with our personalized pool design process
              </p>
              <button
                onClick={onGetEstimate}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounce"
              >
                Start Your Custom Design Today
              </button>
            </div>
          </div>
        </section>

        {/* Service Description */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Custom Pool Design Process</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                At Aurora Pools, we believe every pool should be as unique as the family who enjoys it. Our custom pool design service begins with understanding your lifestyle, preferences, and vision for your outdoor space. We specialize in creating pools that seamlessly blend with your home's architecture and landscape, whether you prefer modern geometric designs, natural free-form shapes, or luxurious infinity pools.
              </p>
              <p>
                Our experienced design team uses cutting-edge 3D rendering technology to bring your vision to life before construction begins. We collaborate closely with you throughout the design process, ensuring every detail—from the pool's shape and depth to water features and lighting—reflects your personal style and functional needs. The result is a one-of-a-kind pool that serves as the centerpiece of your outdoor living space.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Choose Custom Pool Design?</h2>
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

        {/* Design Process */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Design Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-6">Step-by-Step Approach</h3>
                <div className="space-y-4">
                  {designProcess.map((step, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-8 h-8 bg-sky-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-sky-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-800 mb-4">What You Get</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Detailed 3D renderings</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Material specifications</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Construction timeline</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-700">Permit assistance</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Gallery */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Design Transformations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/1078981/pexels-photo-1078981.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Before Design" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      Concept
                    </div>
                  </div>
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=400" alt="After Design" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      Reality
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800">Austin Hill Country Modern Pool</h4>
                  <p className="text-gray-600 text-sm">Custom infinity design with natural stone features</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Before Design" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      Concept
                    </div>
                  </div>
                  <div className="relative">
                    <img src="https://images.pexels.com/photos/2598638/pexels-photo-2598638.jpeg?auto=compress&cs=tinysrgb&w=400" alt="After Design" className="w-full h-48 object-cover" />
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-semibold">
                      Reality
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-gray-800">Dallas Luxury Resort-Style Pool</h4>
                  <p className="text-gray-600 text-sm">Custom geometric design with integrated spa</p>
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
            <h2 className="text-4xl font-bold mb-6">Ready to Design Your Dream Pool?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let's create a custom pool design that perfectly fits your lifestyle and budget.
            </p>
            <button
              onClick={onGetEstimate}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Your Free Design Consultation
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CustomPoolDesign;