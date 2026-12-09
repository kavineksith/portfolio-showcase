import React from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/id/225/1920/1080"
          alt="Fine Dining Atmosphere"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/70 via-dark-900/40 to-dark-900"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h2 className="text-gold-400 text-sm md:text-base uppercase tracking-[0.3em] mb-4">
            The Pinnacle of Taste
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight">
            Experience Dining <br />
            <span className="italic font-light text-gray-200">Like Never Before</span>
          </h1>
          <p className="max-w-xl mx-auto text-gray-300 text-lg md:text-xl font-light mb-10 leading-relaxed">
            Where flavor meets art. Crafted with passion by world-class chefs in an atmosphere of pure elegance.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="#reservation"
              className="px-8 py-4 bg-gold-400 text-dark-900 text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-lg shadow-gold-400/20"
            >
              Book a Table
            </a>
            <a
              href="#menu"
              className="px-8 py-4 border border-white text-white text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-dark-900 transition-colors duration-300"
            >
              View Menu
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={32} />
      </motion.div>
    </section>
  );
};