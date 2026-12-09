import React from 'react';
import { GALLERY_IMAGES } from '../constants';
import { motion } from 'framer-motion';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-dark-800">
       <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-white mb-4">The Atmosphere</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">A visual journey through our culinary world.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {GALLERY_IMAGES.map((src, index) => (
                <motion.div
                  key={index}
                  className={`relative overflow-hidden group ${index === 1 || index === 4 ? 'col-span-1 row-span-2 h-full' : 'col-span-1 h-64 md:h-80'}`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <img
                    src={src}
                    alt="Gallery"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                     <span className="text-gold-400 text-2xl font-serif italic">View</span>
                  </div>
                </motion.div>
             ))}
          </div>
       </div>
    </section>
  );
};