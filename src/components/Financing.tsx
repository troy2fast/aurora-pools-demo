import React from 'react';
import { CreditCard, Calculator, CheckCircle } from 'lucide-react';

const Financing = () => {
  const benefits = [
    'Flexible payment terms up to 20 years',
    'Competitive interest rates',
    'Quick approval process',
    'No prepayment penalties',
    'Multiple financing partners'
  ];

  return (
    <section id="financing" className="py-16 bg-sky-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Affordable Financing Available</h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At Aurora Pools, we believe in making your dream pool a reality. Explore our flexible 
              financing options to get started today without breaking your budget.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            <button className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Learn More About Financing
            </button>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-center mb-6">
              <Calculator className="w-16 h-16 text-sky-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">Quick Estimate</h3>
              <p className="text-gray-600">Get an idea of your monthly payments</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pool Budget</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                  <option>$30,000 - $50,000</option>
                  <option>$50,000 - $75,000</option>
                  <option>$75,000 - $100,000</option>
                  <option>$100,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Loan Term</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                  <option>10 years</option>
                  <option>15 years</option>
                  <option>20 years</option>
                </select>
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
                Calculate Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Financing;