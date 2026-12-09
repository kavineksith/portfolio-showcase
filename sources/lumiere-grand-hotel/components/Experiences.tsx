import React from 'react';
import { Experience } from '../types';

const experiences: Experience[] = [
  {
    title: 'Private Yacht Tour',
    description: 'Explore the coastline in style with our private charter.',
    image: 'https://picsum.photos/400/600?random=6',
  },
  {
    title: 'Holistic Spa Rituals',
    description: 'Ancient healing techniques meets modern luxury.',
    image: 'https://picsum.photos/400/600?random=7',
  },
  {
    title: 'Wine Tasting Class',
    description: 'Guided by our master sommelier in the cellar.',
    image: 'https://picsum.photos/400/600?random=8',
  },
  {
    title: 'Sunset Yoga',
    description: 'Find your center on our private beachfront deck.',
    image: 'https://picsum.photos/400/600?random=9',
  },
];

const Experiences: React.FC = () => {
  return (
    <section className="py-24 bg-stone-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
             <div>
                <span className="text-gold-600 uppercase tracking-widest text-sm font-bold">Curated for You</span>
                <h2 className="font-serif text-4xl md:text-5xl text-charcoal mt-4">Exclusive Experiences</h2>
            </div>
            <button className="hidden md:block text-charcoal border-b border-gray-400 pb-1 hover:border-charcoal transition-colors uppercase text-sm tracking-widest">
                View All Activities
            </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="group relative overflow-hidden h-[450px] cursor-pointer">
              <img
                src={exp.image}
                alt={exp.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white font-serif text-2xl mb-2">{exp.title}</h3>
                    <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {exp.description}
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 md:hidden text-center">
             <button className="text-charcoal border-b border-gray-400 pb-1 uppercase text-sm tracking-widest">
                View All Activities
            </button>
        </div>
      </div>
    </section>
  );
};

export default Experiences;