import React from 'react';

export const SpecialOffer: React.FC = () => {
  return (
    <div className="relative bg-burgundy-900 py-16 overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
           <h3 className="text-gold-400 font-serif text-3xl italic mb-2">Winter Solstice Menu</h3>
           <p className="text-white/90 text-lg max-w-xl">Experience our limited-time 7-course tasting menu featuring seasonal game and rare vintages. Available until January 31st.</p>
        </div>
        <button className="px-8 py-3 border border-gold-400 text-gold-400 hover:bg-gold-400 hover:text-dark-900 transition-all duration-300 uppercase text-sm font-bold tracking-widest whitespace-nowrap">
           View Tasting Menu
        </button>
      </div>
    </div>
  );
};