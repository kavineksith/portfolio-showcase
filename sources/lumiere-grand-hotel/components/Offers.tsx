import React from 'react';

const Offers: React.FC = () => {
  return (
    <section className="py-24 bg-cream">
        <div className="container mx-auto px-6">
            <div className="mb-12">
                 <h2 className="font-serif text-4xl text-charcoal">Exclusive Offers</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Offer 1 */}
                <div className="relative h-[300px] flex items-center bg-white shadow-lg overflow-hidden group">
                    <div className="w-1/2 h-full overflow-hidden">
                        <img src="https://picsum.photos/400/300?random=30" alt="Spa" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="w-1/2 p-8">
                        <span className="text-gold-600 text-xs font-bold uppercase tracking-widest mb-2 block">Limited Time</span>
                        <h3 className="font-serif text-2xl text-charcoal mb-4">Wellness Retreat</h3>
                        <p className="text-gray-500 text-sm mb-6">Enjoy a complimentary 60-minute massage with any 3-night stay in a suite.</p>
                        <a href="#" className="text-charcoal uppercase text-xs font-bold tracking-widest border-b border-gray-300 pb-1 hover:border-gold-500 transition-colors">View Offer</a>
                    </div>
                </div>

                {/* Offer 2 */}
                <div className="relative h-[300px] flex items-center bg-white shadow-lg overflow-hidden group">
                     <div className="w-1/2 p-8 order-2 md:order-1 bg-charcoal text-white h-full flex flex-col justify-center">
                        <span className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2 block">Members Only</span>
                        <h3 className="font-serif text-2xl mb-4">Romance Package</h3>
                        <p className="text-gray-400 text-sm mb-6">Champagne upon arrival, private dinner on the balcony, and late checkout.</p>
                        <a href="#" className="text-white uppercase text-xs font-bold tracking-widest border-b border-gray-600 pb-1 hover:border-gold-400 transition-colors self-start">View Offer</a>
                    </div>
                    <div className="w-1/2 h-full overflow-hidden order-1 md:order-2">
                        <img src="https://picsum.photos/400/300?random=31" alt="Dining" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};
export default Offers;