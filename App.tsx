
import React, { useState, useEffect } from 'react';
import { NotificationBar } from './components/NotificationBar';
import { Hero } from './components/Hero';
import { ProductShowcase } from './components/ProductShowcase';
import { WhatYouGet } from './components/WhatYouGet';
import { WhyUs } from './components/WhyUs';
import { Bonuses } from './components/Bonuses';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Guarantee } from './components/Guarantee';
import { Footer } from './components/Footer';
import { Shield } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ultra fast 300ms loading for instant experience
    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen selection:bg-accent selection:text-slate-950">
      {/* LOADER ULTRA RÁPIDO */}
      <div className={`reveal-overlay ${!loading ? 'hidden' : ''}`}>
        <div className="flex flex-col items-center">
          <Shield className="w-16 h-16 md:w-24 md:h-24 text-accent animate-pulse-gold mb-4" />
          <div className="text-accent font-black tracking-[0.2em] uppercase text-[10px] md:text-xs animate-pulse">Optimizando tu experiencia...</div>
        </div>
      </div>

      <NotificationBar />
      <Hero />
      <ProductShowcase />
      
      {/* Divisor de Impacto Visual */}
      <section className="h-[25vh] md:h-[40vh] relative overflow-hidden flex items-center justify-center">
         <div className="absolute inset-0 bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1470219556762-1771e7f9427d?auto=format&fit=crop&q=60&w=1200" 
              className="w-full h-full object-cover opacity-20 md:opacity-30" 
              alt="Atmósfera de Oración"
              loading="lazy"
            />
         </div>
         <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-white/5 pointer-events-none"></div>
         <div className="relative z-10 text-center p-6">
            <h2 className="text-xl md:text-4xl lg:text-5xl font-black text-white italic drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] leading-tight">
              "Lo que Dios unió,<br className="md:hidden" /> no lo separe el hombre."
            </h2>
         </div>
      </section>

      <WhatYouGet />
      <WhyUs />
      <Bonuses />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Guarantee />
      <Footer />
    </div>
  );
};

export default App;