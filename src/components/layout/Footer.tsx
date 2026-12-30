import React from 'react';
import { Heart, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold mb-4">Dine<span className="text-amber-600">blox</span></h2>
            <p className="text-gray-300 mb-4">
              Your <a href="/secret">smart</a> restaurant companion for finding the <a href="/secretllm">perfect</a> main course, powered by AI and real <a href="/secretllmtwo">customer</a> experiences.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Explore</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="/#explore" className="text-gray-300 hover:text-white transition-colors">Popular Restaurants</a></li>
              <li><a href="/cuisines" className="text-gray-300 hover:text-white transition-colors">Cuisine Types</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Help</h3>
            <ul className="space-y-2">
              <li><a href="/faq" className="text-gray-300 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="/contactus" className="text-gray-300 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="/privacypolicy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/termsofservice" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">Subscribe to get updates on new features and restaurants.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-gray-800 text-white px-4 py-2 rounded-l focus:outline-none"
              />
              <button 
                onClick={() => navigate(`/`)}
                className="bg-amber-600 text-white px-4 py-2 rounded-r hover:bg-amber-700 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm">© 2025-2026 Dineblox. All rights reserved.</p>
          <p className="text-gray-300 text-sm flex items-center mt-4 md:mt-0">
            Made with <Heart size={16} className="text-red-500 mx-1" /> for food lovers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;