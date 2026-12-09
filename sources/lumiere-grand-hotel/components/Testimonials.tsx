import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

const reviews: Review[] = [
  {
    id: '1',
    name: 'Eleanor Sterling',
    location: 'London, UK',
    rating: 5,
    text: "The service was impeccable from the moment we arrived. The Presidential Suite exceeded all expectations. Truly a world-class experience.",
    image: 'https://picsum.photos/100/100?random=20'
  },
  {
    id: '2',
    name: 'James Harrington',
    location: 'New York, USA',
    rating: 5,
    text: "Lumière Grand is not just a hotel; it's a destination. The fine dining at L'Orangerie was the highlight of our trip.",
    image: 'https://picsum.photos/100/100?random=21'
  },
  {
    id: '3',
    name: 'Sophia Laurent',
    location: 'Paris, France',
    rating: 5,
    text: "Elegant, peaceful, and absolutely stunning. The spa treatments were divine. I haven't felt this relaxed in years.",
    image: 'https://picsum.photos/100/100?random=22'
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-charcoal text-white relative">
      <div className="absolute top-0 right-0 p-12 opacity-10">
        <Quote size={200} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Guest Impressions</h2>
          <div className="w-16 h-1 bg-gold-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white/5 p-8 border border-white/10 rounded-sm hover:bg-white/10 transition-colors duration-300">
              <div className="flex gap-1 text-gold-400 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-gray-300 leading-relaxed italic font-serif text-lg mb-8">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold-400"
                />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wide">{review.name}</h4>
                  <span className="text-xs text-gray-500 block mt-1">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;