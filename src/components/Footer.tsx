import React from 'react';
import { Facebook, Instagram, Camera } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold text-sky-400 mb-4">Aurora Pools</h3>
            <p className="text-gray-300 mb-4">
              Creating stunning pool designs that transform your backyard into a personal paradise.
            </p>
            <div className="space-y-2 text-gray-300">
              <p>📞 512-217-7644</p>
              <p>✉️ info@aurorapools.com</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#home" className="text-gray-300 hover:text-sky-400 transition-colors block">Home</a>
              <a href="#about" className="text-gray-300 hover:text-sky-400 transition-colors block">About Us</a>
              <a href="#services" className="text-gray-300 hover:text-sky-400 transition-colors block">Services</a>
              <a href="#gallery" className="text-gray-300 hover:text-sky-400 transition-colors block">Gallery</a>
              <a href="#financing" className="text-gray-300 hover:text-sky-400 transition-colors block">Financing</a>
              <a href="#blog" className="text-gray-300 hover:text-sky-400 transition-colors block">Blog</a>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-sky-400 transition-colors">
                <Camera size={24} />
              </a>
            </div>
            <p className="text-gray-300 text-sm">
              Stay updated with our latest projects and pool design inspiration.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Aurora Pools. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-sky-400 transition-colors">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;