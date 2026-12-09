import React from 'react';
import { Wifi, Droplets, Utensils, Dumbbell, Car, Flower2, Clock, Globe } from 'lucide-react';
import { Amenity } from '../types';

const amenitiesList: Amenity[] = [
  { icon: Droplets, title: 'Infinity Pool', description: 'Heated outdoor pool with skyline views.' },
  { icon: Utensils, title: 'Fine Dining', description: 'Michelin-starred culinary experiences.' },
  { icon: Flower2, title: 'Luxury Spa', description: 'Rejuvenating treatments and massages.' },
  { icon: Clock, title: '24/7 Room Service', description: 'Gourmet dining delivered to your door.' },
  { icon: Dumbbell, title: 'Fitness Center', description: 'State-of-the-art gym equipment.' },
  { icon: Car, title: 'Valet Parking', description: 'Secure and convenient parking service.' },
  { icon: Globe, title: 'Concierge', description: 'Expert local guides and booking assistance.' },
  { icon: Wifi, title: 'High-Speed Wi-Fi', description: 'Complimentary fiber-optic internet.' },
];

const Amenities: React.FC = () => {
  return (
    <section className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="mb-8 md:mb-0">
                <span className="text-gold-400 uppercase tracking-widest text-sm font-bold">Our Features</span>
                <h2 className="font-serif text-4xl md:text-5xl mt-4">Unparalleled Amenities</h2>
            </div>
            <p className="text-gray-400 max-w-md text-sm leading-loose">
                Every detail at Lumière Grand is curated to ensure your stay is effortless, comfortable, and truly memorable.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {amenitiesList.map((item, index) => (
            <div key={index} className="group p-6 border border-white/5 hover:border-gold-500/50 bg-white/5 hover:bg-white/10 transition-all duration-500 rounded-sm">
              <div className="mb-6 text-gold-400 group-hover:text-white transition-colors duration-300">
                <item.icon size={32} strokeWidth={1} />
              </div>
              <h3 className="font-serif text-xl mb-3 tracking-wide">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;