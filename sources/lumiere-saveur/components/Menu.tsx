import React from 'react';
import { MENU_ITEMS } from '../constants';
import { motion } from 'framer-motion';

export const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-20 md:py-32 bg-dark-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h4 className="text-gold-400 uppercase tracking-widest text-sm mb-3">Discover</h4>
          <h2 className="text-4xl md:text-5xl font-serif text-white">Our Signature Menu</h2>
          <div className="w-24 h-1 bg-gold-400 mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative h-64 overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {item.isSpecial && (
                  <div className="absolute top-4 right-4 bg-gold-400 text-dark-900 text-xs font-bold uppercase px-3 py-1 tracking-wider">
                    Chef's Special
                  </div>
                )}
              </div>
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-2xl font-serif text-white group-hover:text-gold-400 transition-colors">
                  {item.name}
                </h3>
                <span className="text-xl font-bold text-gold-400">{item.price}</span>
              </div>
              <p className="text-gray-400 font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-10 py-4 border border-gold-400 text-gold-400 text-sm font-bold uppercase tracking-widest hover:bg-gold-400 hover:text-dark-900 transition-all duration-300">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};