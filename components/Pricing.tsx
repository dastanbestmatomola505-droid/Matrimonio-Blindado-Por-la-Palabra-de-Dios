
import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, CreditCard, Star, Gift, Timer } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(86400); // 24 hours in seconds
  const checkoutUrl = "https://pay.hotmart.com/Y104183239R?checkoutMode=10";

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section id="offer" className="py-20 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.05)_0%,_transparent_70%)] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 shadow-[0_50px_100px_rgba(0,0,0,0.5)] gold-glow">
          
          <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-slate-950 rounded-full text-xs md:text-sm font-black mb-10 shadow-xl animate-bounce">
            <Gift className="w-4 h-4" />
            OFERTA ESPECIAL: COMPRA 1, LLEVA 2
          </div>

          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">Blindaje Completo</h2>
          
          <div className="mb-10 flex flex-col items-center">
             <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-accent text-accent" />)}
             </div>
             <p className="text-accent text-xl md:text-3xl font-black italic tracking-tight">
               "Compré uno, pagué uno, y me llevé dos."
             </p>
             <p className="text-slate-400 text-xs md:text-sm mt-2 font-bold uppercase tracking-widest">Oferta válida por tiempo limitado</p>
          </div>
          
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="flex items-center gap-3 bg-slate-950 px-6 py-3 rounded-2xl border-2 border-accent/30 shadow-2xl">
              <Timer className="w-6 h-6 text-accent animate-pulse" />
              <div className="flex flex-col items-start leading-none">
                <span className="text-[10px] font-black text-accent/70 uppercase">Expira en:</span>
                <span className="font-mono text-2xl md:text-3xl text-white font-black tracking-tighter">{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-12">
            <p className="text-slate-500 line-through text-lg md:text-xl font-bold italic opacity-60">Valor Real: $47.00</p>
            <div className="flex flex-col items-center">
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-accent font-black mb-2">Acceso de por vida por solo</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-white/70">$</span>
                <span className="text-7xl md:text-9xl font-black text-white drop-shadow-[0_0_30px_rgba(251,191,36,0.4)]">9.90</span>
              </div>
            </div>
          </div>

          <a 
            href={checkoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-accent hover:bg-yellow-500 text-slate-950 font-black text-xl md:text-2xl py-6 md:py-8 rounded-2xl md:rounded-[2rem] shadow-[0_20px_50px_rgba(217,119,6,0.5)] transition-all transform hover:scale-[1.03] active:scale-95 mb-10 flex flex-col items-center justify-center group border-b-8 border-yellow-700 text-center px-4"
          >
            <span className="group-hover:translate-x-1 transition-transform uppercase">¡SÍ! QUIERO BLINDAR MI MATRIMONIO AHORA</span>
            <span className="text-[10px] md:text-xs opacity-75 mt-1 font-bold uppercase tracking-widest">Haz clic aquí y comienza la restauración hoy</span>
          </a>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <div className="flex items-center justify-center gap-2 bg-white/5 p-4 rounded-xl border border-white/5">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              Compra Segura
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/5 p-4 rounded-xl border border-white/5">
              <Lock className="w-5 h-5 text-green-500" />
              Acceso Inmediato
            </div>
            <div className="flex items-center justify-center gap-2 bg-white/5 p-4 rounded-xl border border-white/5">
              <CreditCard className="w-5 h-5 text-green-500" />
              Pago Único
            </div>
          </div>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-4 opacity-40 grayscale hover:grayscale-0 transition-all duration-500 flex-wrap px-4">
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 md:h-6" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3 md:h-4" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 md:h-8" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Pix_logo.svg" alt="Pix" className="h-4 md:h-6" />
        </div>
      </div>
    </section>
  );
};
