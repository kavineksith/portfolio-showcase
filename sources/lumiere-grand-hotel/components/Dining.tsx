import React from 'react';
import { DiningItem } from '../types';

const diningItems: DiningItem[] = [
    {
        name: "L'Orangerie",
        description: "Experience authentic French cuisine in a romantic, candlelit setting. Our signature tasting menu is a journey through the provinces of France.",
        image: "https://picsum.photos/800/600?random=4"
    },
    {
        name: "The Rooftop Bar",
        description: "Sip on artisanal cocktails while watching the sun set over the city skyline. A vibrant atmosphere with nightly jazz performances.",
        image: "https://picsum.photos/800/600?random=5"
    }
];

const Dining: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
            <h2 className="font-serif text-5xl md:text-6xl text-charcoal mb-6">Culinary Excellence</h2>
            <p className="text-gray-500 max-w-2xl mx-auto italic font-serif text-xl">"A symphony of flavors crafted by world-renowned chefs."</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Featured Item 1 */}
            <div className="relative group overflow-hidden shadow-2xl">
                <img src={diningItems[0].image} alt={diningItems[0].name} className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-serif text-3xl text-white mb-2">{diningItems[0].name}</h3>
                    <div className="w-12 h-1 bg-gold-400 mb-4"></div>
                    <p className="text-gray-200 text-sm leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{diningItems[0].description}</p>
                </div>
            </div>

             {/* Text Block for Item 2 - Alternating Layout Style */}
             <div className="flex flex-col justify-center lg:pl-12 order-last lg:order-none">
                <span className="text-gold-500 uppercase tracking-widest text-xs font-bold mb-4">Signature Dining</span>
                <h3 className="font-serif text-4xl text-charcoal mb-6">{diningItems[1].name}</h3>
                <p className="text-gray-600 leading-loose mb-8 text-lg font-light">
                    {diningItems[1].description}
                </p>
                <ul className="space-y-4 mb-10">
                    <li className="flex items-center text-sm uppercase tracking-wide text-gray-800">
                        <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                        Panoramic City Views
                    </li>
                    <li className="flex items-center text-sm uppercase tracking-wide text-gray-800">
                        <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                        Premium Mixology
                    </li>
                    <li className="flex items-center text-sm uppercase tracking-wide text-gray-800">
                        <span className="w-2 h-2 bg-gold-400 rounded-full mr-4"></span>
                        Private VIP Lounges
                    </li>
                </ul>
                <button className="self-start px-8 py-3 border-b-2 border-charcoal text-charcoal uppercase tracking-widest text-sm hover:border-gold-500 hover:text-gold-600 transition-colors">
                    Reserve a Table
                </button>
             </div>
        </div>
      </div>
    </section>
  );
};

export default Dining;