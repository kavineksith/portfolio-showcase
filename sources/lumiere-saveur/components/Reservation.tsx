import React from 'react';
import { motion } from 'framer-motion';

export const Reservation: React.FC = () => {
  return (
    <section id="reservation" className="py-20 md:py-32 bg-dark-800 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-dark-900 skew-x-12 transform translate-x-20 hidden lg:block border-l border-white/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2">
            <h4 className="text-gold-400 uppercase tracking-widest text-sm mb-2">Book Your Table</h4>
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-6">Experience the Unforgettable</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Whether it's a romantic dinner for two, a business lunch, or a family celebration, we promise an exceptional dining experience. Reservations are recommended 2 weeks in advance for weekends.
            </p>
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                 <span className="text-gold-400 font-bold w-24">Phone:</span> +1 (555) 123-4567
              </div>
              <div className="flex items-center text-gray-300">
                 <span className="text-gold-400 font-bold w-24">Email:</span> reservations@lumiere.com
              </div>
            </div>
          </div>

          <motion.div
            className="lg:w-1/2 bg-white/5 p-8 md:p-12 backdrop-blur-sm border border-white/10 w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gray-400">Date</label>
                  <input type="date" className="w-full bg-dark-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gray-400">Time</label>
                  <select className="w-full bg-dark-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors">
                    <option>6:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-wider text-gray-400">Guests</label>
                   <select className="w-full bg-dark-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors">
                    <option>2 People</option>
                    <option>3 People</option>
                    <option>4 People</option>
                    <option>5+ People</option>
                  </select>
                </div>
                <div className="space-y-2">
                   <label className="text-xs uppercase tracking-wider text-gray-400">Phone</label>
                   <input type="tel" placeholder="(555) 000-0000" className="w-full bg-dark-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors" />
                </div>
              </div>

               <div className="space-y-2">
                   <label className="text-xs uppercase tracking-wider text-gray-400">Full Name</label>
                   <input type="text" placeholder="John Doe" className="w-full bg-dark-900 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-gold-400 transition-colors" />
                </div>

              <button type="button" className="w-full bg-gold-400 text-dark-900 font-bold uppercase tracking-widest py-4 hover:bg-white transition-colors duration-300 mt-4">
                Confirm Reservation
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};