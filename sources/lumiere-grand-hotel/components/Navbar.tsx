import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Rooms', href: '#rooms' },
    { name: 'Dining', href: '#dining' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-charcoal/95 backdrop-blur-md border-white/10 py-4 shadow-xl'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col items-center group">
          <span className={`font-serif text-3xl tracking-widest uppercase transition-colors duration-300 ${isScrolled ? 'text-gold-400' : 'text-white'}`}>
            Lumière
          </span>
          <span className={`text-[0.6rem] tracking-[0.3em] uppercase mt-1 transition-colors duration-300 ${isScrolled ? 'text-gray-400' : 'text-gray-300'}`}>
            Grand Hotel
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-widest font-medium transition-colors duration-300 hover:text-gold-400 ${
                isScrolled ? 'text-gray-200' : 'text-white/90'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* CTA & Actions */}
        <div className="hidden lg:flex items-center space-x-6">
           <a href="#contact" className={`flex items-center gap-2 transition-colors ${isScrolled ? 'text-white' : 'text-white'}`}>
                <Phone size={18} />
                <span className="text-sm font-light">+1 (888) 555-0199</span>
           </a>
          <a
            href="#booking"
            className="px-6 py-2 bg-gold-400 text-white text-sm font-semibold uppercase tracking-wider hover:bg-gold-500 transition-colors duration-300 rounded-sm"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-charcoal z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-white"
        >
            <X size={32} />
        </button>

        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-2xl font-serif text-white hover:text-gold-400 transition-colors"
          >
            {link.name}
          </a>
        ))}
        <a
            href="#booking"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-8 px-8 py-3 bg-gold-400 text-white text-lg font-serif tracking-widest"
        >
            Book Your Stay
        </a>
      </div>
    </nav>
  );
};

export default Navbar;