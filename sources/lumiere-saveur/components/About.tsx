import React from 'react';
import { motion } from 'framer-motion';
import { Star, Award, Leaf } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-dark-900 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-gold-400 uppercase tracking-widest text-sm mb-2">Our Story</h4>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
              A Symphony of <span className="italic text-gold-400">Flavors</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Nestled in the heart of the city, Lumière & Saveur is more than just a restaurant; it is a culinary destination. Founded by Chef Antoine Devereaux, our mission is to transform fresh, locally-sourced ingredients into unforgettable masterpieces.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              We believe dining is an emotional experience. From the warm, ambient lighting to the meticulous plating, every detail is curated to delight your senses.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center lg:items-start">
                <Leaf className="text-gold-400 mb-3" size={32} />
                <h3 className="text-white font-bold text-lg mb-1">Fresh Ingredients</h3>
                <p className="text-gray-500 text-sm">Farm-to-table philosophy.</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <Award className="text-gold-400 mb-3" size={32} />
                <h3 className="text-white font-bold text-lg mb-1">Award Winning</h3>
                <p className="text-gray-500 text-sm">3 Michelin stars.</p>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <Star className="text-gold-400 mb-3" size={32} />
                <h3 className="text-white font-bold text-lg mb-1">Authentic Recipes</h3>
                <p className="text-gray-500 text-sm">Heritage meets modern.</p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute top-4 left-4 w-full h-full border-2 border-gold-400/30 z-0 transform translate-x-4 translate-y-4"></div>
              <img
                src="https://picsum.photos/id/342/600/700"
                alt="Chef plating a dish"
                className="relative z-10 w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};