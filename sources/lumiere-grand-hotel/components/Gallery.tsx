import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  'https://picsum.photos/800/800?random=10',
  'https://picsum.photos/800/600?random=11',
  'https://picsum.photos/600/800?random=12',
  'https://picsum.photos/800/600?random=13',
  'https://picsum.photos/800/800?random=14',
  'https://picsum.photos/600/800?random=15',
];

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage !== null) {
      setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold-500 uppercase tracking-widest text-sm font-bold">Visual Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal mt-4">Gallery</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
           {/* Simple Masonry-like simulation with row spans */}
          {galleryImages.map((src, idx) => (
            <div 
                key={idx} 
                className={`relative group overflow-hidden cursor-zoom-in ${idx === 0 || idx === 4 ? 'md:col-span-2' : ''} ${idx === 2 ? 'md:row-span-2' : ''}`}
                onClick={() => openLightbox(idx)}
            >
              <img
                src={src}
                alt={`Gallery ${idx}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white font-serif italic text-xl">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors">
            <X size={40} strokeWidth={1} />
          </button>
          
          <button 
            className="absolute left-4 md:left-10 text-white/50 hover:text-white transition-colors"
            onClick={prevImage}
          >
            <ChevronLeft size={48} strokeWidth={1} />
          </button>

          <img
            src={galleryImages[selectedImage]}
            alt="Selected"
            className="max-h-[85vh] max-w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />

           <button 
            className="absolute right-4 md:right-10 text-white/50 hover:text-white transition-colors"
            onClick={nextImage}
          >
            <ChevronRight size={48} strokeWidth={1} />
          </button>
          
          <div className="absolute bottom-6 left-0 w-full text-center text-white/60 font-serif tracking-widest text-sm">
            {selectedImage + 1} / {galleryImages.length}
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;