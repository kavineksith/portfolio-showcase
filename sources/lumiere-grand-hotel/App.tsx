import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Dining from './components/Dining';
import Experiences from './components/Experiences';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import Offers from './components/Offers';
import { ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans text-charcoal w-full overflow-x-hidden">
      <Navbar />
      
      <main>
        <div id="home">
          <Hero />
        </div>
        
        <div id="rooms">
          <Rooms />
        </div>

        <div id="amenities">
          <Amenities />
        </div>

        <div id="dining">
          <Dining />
        </div>

        <div id="experiences">
          <Experiences />
        </div>
        
        <div id="gallery">
          <Gallery />
        </div>

        <div id="offers">
          <Offers />
        </div>

        <div id="reviews">
            <Testimonials />
        </div>

        <div id="booking">
            <BookingSection />
        </div>
      </main>

      <Footer />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 bg-gold-400 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:bg-gold-500 hover:scale-110 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;