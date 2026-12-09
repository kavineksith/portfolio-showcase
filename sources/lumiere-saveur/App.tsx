import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Chefs } from './components/Chefs';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Reservation } from './components/Reservation';
import { Footer } from './components/Footer';
import { SpecialOffer } from './components/SpecialOffer';

function App() {
  return (
    <div className="relative min-h-screen bg-dark-900 text-gray-200 overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <SpecialOffer />
        <Chefs />
        <Gallery />
        <Testimonials />
        <Reservation />
      </main>
      <Footer />
    </div>
  );
}

export default App;