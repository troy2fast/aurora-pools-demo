import React, { useEffect } from 'react';
import { ArrowLeft, Mountain, Shield, TrendingUp, CheckCircle, Palette, Hammer, RefreshCw, Sparkles } from 'lucide-react';
import Header from '../Header';

interface MasonryOutdoorFeaturesProps {
  onBack: () => void;
  onGetEstimate: () => void;
  onServiceSelect: (servicePage: string) => void;
}

const MasonryOutdoorFeatures: React.FC<MasonryOutdoorFeaturesProps> = ({ onBack, onGetEstimate, onServiceSelect }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const benefits = [
    {
      icon: <Shield className="w-8 h-8 text-sky-500" />,
      title: "Lasting Beauty and Durability",
      description: "Our masonry work is built to withstand Texas weather conditions for generations. Using premium natural stone, brick, and concrete materials, we create outdoor features that maintain their beauty and structural integrity through decades of use and weather exposure.",
      impact: "50+ year lifespan with minimal maintenance required"
    },
    {
      icon: <Mountain className="w-8 h-8 text-sky-500" />,
      title: "Custom Craftsmanship",
      description: "Every masonry project is uniquely crafted to complement your pool design and home architecture. Our skilled masons bring decades of experience to create one-of-a-kind features that reflect your personal style and enhance your outdoor living space.",
      impact: "100% custom designs tailored to your specific vision"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-sky-500" />,
      title: "Significant Property Value Increase",
      description: "Professional masonry work adds substantial value to your property while creating functional outdoor living spaces. Quality stonework and outdoor features are highly sought after by buyers and significantly enhance your home's market appeal.",
      impact: "Increase property value by 15-25% with premium masonry features"
    }
  ];

  const masonryServices = [
    {
      category: "Fire Features",
      items: [
        "Custom fire pits and fire bowls",
        "Outdoor fireplaces and chimneys",
        "Fire and water combination features",
        "Built-in seating around fire features",
        "Gas line installation and safety systems"
      ]
    },
    {
      category: "Outdoor Kitchens",
      items: [
        "Natural stone countertops",
        "Built-in grills and cooking stations",
        "Pizza ovens and smokers",
        "Storage and prep areas",
        "Bar seating and entertainment areas"
      ]
    },
    {
      category: "Structural Elements",
      items: [
        "Retaining walls and terracing",
        "Decorative columns and pillars",
        "Garden walls and privacy screens",
        "Steps and staircases",
        "Pergola and gazebo foundations"
      ]
    }
  ];

  const materials = [
    { name: "Texas Limestone", description: "Local limestone perfect for Hill Country aesthetics" },
    { name: "Flagstone", description: "Durable and slip-resistant for pool areas" },
    { name: "Travertine", description: "Elegant natural stone that stays cool underfoot" },
    { name: "Brick", description: "Classic material for traditional and modern designs" },
    { name: "Manufactured Stone", description: "Consistent appearance with natural stone beauty" },
    { name: "Concrete Block", description: "Versatile and cost-effective for structural work" }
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
                Expert Masonry & Outdoor Features for Lasting Beauty
              </h1>
              <p className="text-xl mb-8 opacity-90 animate-fade-in">
                Create stunning outdoor living spaces with custom masonry work that complements your pool perfectly
              </p>
              <button
                onClick={onGetEstimate}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg animate-bounce"
              >
                Get Your Masonry Quote Today
              </button>
            </div>
          </div>
        </section>

        {/* Service Description */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Masterful Masonry Craftsmanship</h2>
            <div className="text-lg text-gray-600 leading-relaxed space-y-4">
              <p>
                Aurora Pools' masonry and outdoor features service brings decades of stonework expertise to create stunning, functional outdoor living spaces. Our master masons specialize in working with natural Texas stone, brick, and concrete to create custom features that perfectly complement your pool design and enhance your property's architectural character.
              </p>
              <p>
                From elegant fire features and outdoor kitchens to structural retaining walls and decorative elements, we combine traditional masonry techniques with modern design principles. Every project is approached with meticulous attention to detail, ensuring that your masonry work not only looks beautiful but also provides lasting durability and functionality for generations of enjoyment.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Why Choose Professional Masonry Work?</h2>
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
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Masonry & Outdoor Feature Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {masonryServices.map((service, index) => (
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

        {/* Materials Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Premium Materials We Use</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {materials.map((material, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{material.name}</h3>
                  <p className="text-gray-600 text-sm">{material.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Our Masonry Process</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Design Consultation & Planning</h3>
                  <p className="text-gray-600">We work with you to design masonry features that complement your pool and home architecture, considering both aesthetic and functional requirements.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Material Selection & Sourcing</h3>
                  <p className="text-gray-600">We help you choose the perfect materials for your project, sourcing premium stone, brick, and concrete that match your design vision and budget.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Foundation & Structural Work</h3>
                  <p className="text-gray-600">Proper foundation and structural preparation ensure your masonry features will last for decades, meeting all local building codes and safety requirements.</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-sky-500 text-white rounded-full flex items-center justify-center text-lg font-bold mr-6 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Expert Installation & Finishing</h3>
                  <p className="text-gray-600">Our master masons carefully install each element with precision craftsmanship, ensuring perfect alignment, proper mortar joints, and beautiful finishing details.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">Featured Masonry Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1001965/pexels-photo-1001965.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Outdoor Kitchen with Natural Stone"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Texas Limestone Outdoor Kitchen</h3>
                  <p className="text-gray-600 mb-4">Complete outdoor kitchen featuring local limestone countertops, built-in grill, and custom storage solutions.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm">Natural Stone</span>
                    <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm">Custom Design</span>
                    <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm">Austin</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Fire Feature with Seating"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Custom Fire Pit with Stone Seating</h3>
                  <p className="text-gray-600 mb-4">Elegant fire feature with integrated stone seating, perfect for evening entertainment and relaxation.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm">Fire Features</span>
                    <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm">Flagstone</span>
                    <span className="bg-sky-100 text-sky-700 px-2 py-1 rounded text-sm">Dallas</span>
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
                onClick={() => onServiceSelect('hardscape-landscaping')}
                className="bg-gray-50 hover:bg-gray-100 p-6 rounded-lg text-center transition-colors duration-300 border border-gray-200"
              >
                <Mountain className="w-8 h-8 text-sky-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-800 mb-2">Hardscape & Landscaping</h3>
                <p className="text-gray-600 text-sm">Complete outdoor environment design</p>
              </button>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 bg-gradient-to-r from-sky-600 to-sky-800 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Add Beautiful Masonry Features?</h2>
            <p className="text-xl mb-8 opacity-90">
              Let's create stunning masonry work that enhances your pool area and adds lasting value to your property.
            </p>
            <button
              onClick={onGetEstimate}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Your Masonry Quote Today
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MasonryOutdoorFeatures;