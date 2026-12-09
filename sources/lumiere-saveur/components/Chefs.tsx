import React from 'react';
import { CHEFS } from '../constants';
import { motion } from 'framer-motion';

export const Chefs: React.FC = () => {
  return (
    <section id="chefs" className="py-20 md:py-32 bg-dark-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h4 className="text-gold-400 uppercase tracking-widest text-sm mb-2">The Masters</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white">Meet Our Chefs</h2>
          </div>
          <p className="text-gray-400 max-w-md mt-6 md:mt-0 text-right md:text-left">
            Behind every exquisite dish lies the passion and precision of our world-renowned culinary team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CHEFS.map((chef, index) => (
            <motion.div
              key={chef.id}
              className="bg-dark-800 p-8 border border-white/5 hover:border-gold-400/30 transition-colors duration-300 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="overflow-hidden mb-6 rounded-sm">
                <img
                  src={chef.image}
                  alt={chef.name}
                  className="w-full h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                />
              </div>
              <h3 className="text-2xl font-serif text-white mb-1">{chef.name}</h3>
              <p className="text-gold-400 text-sm font-bold uppercase tracking-wider mb-4">{chef.role}</p>
              <p className="text-gray-400 leading-relaxed text-sm">
                {chef.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};