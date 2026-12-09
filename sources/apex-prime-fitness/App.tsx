import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Programs } from './components/Programs';
import { Trainers } from './components/Trainers';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { Button } from './components/ui/Button';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-brand selection:text-slate-950">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <Programs />
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent w-full" />
        <Trainers />
        <Pricing />
        <Testimonials />
        
        {/* CTA Banner Section */}
        <section className="relative py-24 flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
                <img 
                    src="https://picsum.photos/id/73/1920/600" 
                    alt="CTA Background" 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand/90 mix-blend-multiply" />
                <div className="absolute inset-0 bg-black/40" />
            </div>
            
            <div className="container mx-auto px-4 relative z-10 text-center">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase italic tracking-tight">
                    Don't Wait. <br/> Start Today.
                </h2>
                <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                    Your future self will thank you. Join Apex Prime Fitness now and get your first week absolutely free.
                </p>
                <Button size="lg" className="bg-white text-brand hover:bg-gray-100 border-0">
                    Join Today
                </Button>
            </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
