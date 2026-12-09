import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Facebook, Instagram, Twitter } from '../brandIcons';
import { NAV_LINKS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-gray-400 pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="text-2xl font-serif font-bold text-white tracking-widest mb-6">
              LUMIÈRE <span className="text-gold-400">&</span> SAVEUR
            </div>
            <p className="text-sm leading-relaxed mb-6">
              An award-winning dining experience in the heart of the city, bringing you the finest flavors from around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gold-400 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold-400 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-6">Explore</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm hover:text-gold-400 transition-colors">{link.name}</a>
                </li>
              ))}
              <li><a href="#" className="text-sm hover:text-gold-400 transition-colors">Gift Cards</a></li>
              <li><a href="#" className="text-sm hover:text-gold-400 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-gold-400 shrink-0 mt-0.5" />
                <span>123 Culinary Avenue, <br />Metropolis, NY 10012</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-gold-400 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-gold-400 shrink-0" />
                <span>hello@lumiere.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white uppercase tracking-widest text-sm font-bold mb-6">Opening Hours</h4>
            <ul className="space-y-3 text-sm">
               <li className="flex justify-between">
                 <span>Mon - Thu</span>
                 <span className="text-white">5:00 PM - 10:00 PM</span>
               </li>
               <li className="flex justify-between">
                 <span>Fri - Sat</span>
                 <span className="text-white">5:00 PM - 11:00 PM</span>
               </li>
               <li className="flex justify-between">
                 <span>Sunday</span>
                 <span className="text-white">4:00 PM - 9:30 PM</span>
               </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 text-center text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} Lumière & Saveur Restaurant. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};