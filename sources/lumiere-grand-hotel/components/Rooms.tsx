import React from 'react';
import { Room } from '../types';
import { ArrowRight, Wifi, Tv, Coffee } from 'lucide-react';

const rooms: Room[] = [
  {
    id: '1',
    name: 'Deluxe Ocean View',
    description: 'A sanctuary of peace featuring panoramic ocean views, a private balcony, and bespoke furnishings.',
    price: 450,
    image: 'https://picsum.photos/600/400?random=1',
    features: ['45m²', 'Ocean View', 'King Bed']
  },
  {
    id: '2',
    name: 'Executive Garden Suite',
    description: 'Surrounded by lush greenery, this suite offers a separate living area and direct garden access.',
    price: 680,
    image: 'https://picsum.photos/600/400?random=2',
    features: ['65m²', 'Garden Access', 'Living Area']
  },
  {
    id: '3',
    name: 'The Presidential Penthouse',
    description: 'The pinnacle of luxury. Private rooftop pool, dedicated butler service, and 360-degree city views.',
    price: 2500,
    image: 'https://picsum.photos/600/400?random=3',
    features: ['150m²', 'Private Pool', 'Butler Service']
  }
];

const Rooms: React.FC = () => {
  return (
    <section className="py-24 bg-cream relative">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <span className="text-gold-500 uppercase tracking-widest text-sm font-bold">Accommodations</span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mt-4 mb-6">Stay in Absolute Comfort</h2>
          <div className="w-24 h-1 bg-gold-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div key={room.id} className="group bg-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer rounded-sm overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={room.image} 
                  alt={room.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2">
                  <span className="text-charcoal font-serif font-bold text-lg">${room.price}</span>
                  <span className="text-xs text-gray-500 uppercase ml-1">/ Night</span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="font-serif text-2xl text-charcoal mb-3 group-hover:text-gold-600 transition-colors">{room.name}</h3>
                <p className="text-gray-500 leading-relaxed text-sm mb-6 line-clamp-2">{room.description}</p>
                
                <div className="flex gap-4 mb-6 border-t border-gray-100 pt-4">
                  {room.features.map((feature, idx) => (
                     <span key={idx} className="text-xs uppercase tracking-wider text-gray-400 font-medium">{feature}</span>
                  ))}
                </div>

                <button className="w-full flex items-center justify-between text-sm uppercase tracking-widest font-bold text-charcoal group-hover:text-gold-600 transition-colors">
                  View Details
                  <ArrowRight size={16} className="transform group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
           <button className="px-10 py-4 border border-charcoal text-charcoal uppercase tracking-widest text-sm hover:bg-charcoal hover:text-white transition-all duration-300">
             View All Suites
           </button>
        </div>
      </div>
    </section>
  );
};

export default Rooms;