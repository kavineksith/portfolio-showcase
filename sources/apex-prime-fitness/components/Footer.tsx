import React from 'react';
import { Dumbbell, MapPin, Mail, Phone } from 'lucide-react';
import { Instagram, Facebook, Twitter } from '../brandIcons';
import { NAV_ITEMS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2">
              <div className="bg-brand p-1.5 rounded-lg">
                <Dumbbell className="w-5 h-5 text-slate-950" />
              </div>
              <span className="text-xl font-black tracking-tighter">
                APEX<span className="text-brand">PRIME</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevating fitness standards since 2015. We are more than a gym; we are a community dedicated to your personal growth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-brand transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-brand transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map(item => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 hover:text-brand transition-colors text-sm">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Programs</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-brand transition-colors text-sm">Strength Training</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand transition-colors text-sm">HIIT & Cardio</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand transition-colors text-sm">Yoga & Mobility</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand transition-colors text-sm">Personal Coaching</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-brand shrink-0" />
                <span>123 Iron Street, Muscle Beach<br />Venice, CA 90291</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-brand shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail className="w-5 h-5 text-brand shrink-0" />
                <span>hello@apexprime.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Apex Prime Fitness. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
