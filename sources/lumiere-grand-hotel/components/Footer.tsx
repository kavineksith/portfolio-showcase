import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Facebook, Instagram, Twitter } from '../brandIcons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="flex flex-col items-start">
             <a href="#" className="flex flex-col items-start group mb-6">
                <span className="font-serif text-3xl tracking-widest uppercase text-white">
                    Lumière
                </span>
                <span className="text-[0.6rem] tracking-[0.3em] uppercase mt-1 text-gray-400">
                    Grand Hotel
                </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              A sanctuary of luxury and elegance. Experience the pinnacle of hospitality in the heart of the city.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-gold-400 shrink-0" />
                <span>123 Luxury Avenue,<br />Beverly Hills, CA 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-400 shrink-0" />
                <span>+1 (888) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-400 shrink-0" />
                <span>reservations@lumieregrand.com</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-gold-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Rooms & Suites</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Dining</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Spa & Wellness</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to receive exclusive offers and news.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your Email Address" 
                className="bg-white/5 border border-white/10 p-3 text-sm text-white placeholder-gray-500 outline-none focus:border-gold-400 transition-colors"
              />
              <button className="bg-gold-400 text-white py-3 text-xs uppercase font-bold tracking-widest hover:bg-gold-500 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-wider">
          <p>&copy; 2023 Lumière Grand Hotel. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;