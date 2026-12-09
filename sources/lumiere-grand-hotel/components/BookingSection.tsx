import React from 'react';
import { Calendar } from 'lucide-react';

const BookingSection: React.FC = () => {
  return (
    <section className="relative py-32 flex items-center justify-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
            src="https://picsum.photos/1920/800?grayscale" 
            alt="Booking Background" 
            className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/80"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="bg-white p-10 md:p-16 max-w-4xl mx-auto shadow-2xl rounded-sm">
            <h2 className="font-serif text-4xl text-charcoal mb-2">Reserve Your Stay</h2>
            <p className="text-gray-500 mb-10">Best Rate Guarantee when you book directly with us.</p>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Check-in</label>
                    <div className="relative border-b border-gray-300 pb-2">
                        <input type="date" className="w-full outline-none text-charcoal font-serif text-lg bg-transparent" />
                    </div>
                </div>
                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Check-out</label>
                    <div className="relative border-b border-gray-300 pb-2">
                        <input type="date" className="w-full outline-none text-charcoal font-serif text-lg bg-transparent" />
                    </div>
                </div>
                
                 <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Room Type</label>
                    <div className="relative border-b border-gray-300 pb-2">
                        <select className="w-full outline-none text-charcoal font-serif text-lg bg-transparent appearance-none">
                            <option>Deluxe Ocean View</option>
                            <option>Executive Garden Suite</option>
                            <option>Presidential Penthouse</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Guests</label>
                    <div className="relative border-b border-gray-300 pb-2">
                         <select className="w-full outline-none text-charcoal font-serif text-lg bg-transparent appearance-none">
                            <option>1 Adult</option>
                            <option>2 Adults</option>
                            <option>2 Adults, 1 Child</option>
                            <option>Family (4+)</option>
                        </select>
                    </div>
                </div>

                <div className="md:col-span-2 mt-8">
                    <button type="button" className="w-full bg-gold-400 text-white py-4 uppercase tracking-[0.2em] font-bold hover:bg-gold-500 transition-all duration-300 shadow-lg">
                        Check Availability
                    </button>
                </div>
            </form>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;