import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-dark-900 border-b border-white/5">
      <div className="container mx-auto px-6">
        <h4 className="text-center text-gold-400 uppercase tracking-widest text-sm mb-4">Testimonials</h4>
        <h2 className="text-center text-4xl md:text-5xl font-serif text-white mb-16">What Our Guests Say</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, index) => (
            <motion.div
              key={review.id}
              className="bg-dark-800 p-8 rounded-sm relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Quote className="absolute top-6 right-6 text-gold-400/20" size={48} />
              
              <div className="flex items-center space-x-1 mb-6 text-gold-400">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-300 italic mb-8 leading-relaxed z-10 relative">"{review.text}"</p>

              <div className="flex items-center space-x-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover border border-gold-400/50" />
                <div>
                  <h5 className="text-white font-serif text-lg">{review.name}</h5>
                  <span className="text-gray-500 text-xs uppercase tracking-wider">Verified Guest</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};