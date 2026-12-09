import React from 'react';
import { ChevronDown, Calendar, User, Search } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?grayscale" 
          alt="Luxury Hotel Lobby"
          className="w-full h-full object-cover scale-105 animate-[kenburns_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-[-50px]">
        <h2 className="text-gold-400 uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-6 animate-fade-in-up">
          Welcome to Lumière Grand
        </h2>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8 animate-fade-in-up delay-100">
          Experience Timeless <br /> <span className="italic text-gold-400">Luxury</span> & Comfort
        </h1>
        <p className="text-gray-200 text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto mb-12 animate-fade-in-up delay-200">
          A 5-star retreat in the heart of the city where elegance meets unforgettable hospitality.
        </p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <a href="#rooms" className="px-8 py-3 bg-transparent border border-white text-white uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-all duration-300">
            Explore Rooms
          </a>
          <a href="#booking" className="px-8 py-3 bg-gold-400 text-white uppercase tracking-widest text-sm hover:bg-gold-500 transition-all duration-300 shadow-lg shadow-gold-400/20">
            Book Your Stay
          </a>
        </div>
      </div>

      {/* Floating Booking Bar (Desktop) */}
      <div className="absolute bottom-0 left-0 w-full z-20 hidden md:block transform translate-y-1/2">
        <div className="container mx-auto px-6">
          <div className="bg-white shadow-2xl rounded-sm p-6 flex items-end justify-between max-w-5xl mx-auto">
            
            <div className="flex-1 px-4 border-r border-gray-200">
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-bold">Check-In</label>
              <div className="flex items-center gap-2 text-charcoal">
                <Calendar size={18} className="text-gold-500" />
                <span className="font-serif text-lg">Oct 24, 2023</span>
              </div>
            </div>

            <div className="flex-1 px-4 border-r border-gray-200">
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-bold">Check-Out</label>
              <div className="flex items-center gap-2 text-charcoal">
                <Calendar size={18} className="text-gold-500" />
                <span className="font-serif text-lg">Oct 28, 2023</span>
              </div>
            </div>

            <div className="flex-1 px-4 border-r border-gray-200">
              <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2 font-bold">Guests</label>
              <div className="flex items-center gap-2 text-charcoal">
                <User size={18} className="text-gold-500" />
                <span className="font-serif text-lg">2 Adults, 1 Room</span>
              </div>
            </div>

            <div className="px-4">
              <button className="bg-charcoal text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-gold-500 transition-colors duration-300 flex items-center gap-2">
                Check Availability
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce md:hidden">
        <ChevronDown size={32} />
      </div>
    </div>
  );
};

export default Hero;