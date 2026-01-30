
import React from 'react';
import { ShieldCheck, ChevronDown, Sparkles, Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  const checkoutUrl = "https://pay.hotmart.com/Y104183239R?checkoutMode=10";

  return (
    <section className="relative min-h-[90vh] md:min-h-[95vh] flex items-center justify-center pt-16 md:pt-24 pb-20 px-4 bg-faith overflow-hidden">
      {/* Dynamic Background Light */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_40%_30%,_rgba(251,191,36,0.12)_0%,_transparent_60%)]"></div>
         <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-950 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
        
        {/* Lado Izquierdo: Titular Cinemático */}
        <div className="text-center lg:text-left order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card border-accent/20 mb-6 md:mb-10">
            <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-accent">Protocolo de Restauración 2026</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black leading-[1.1] mb-6 md:mb-8 text-white text-shadow-gold">
            Tu Matrimonio <br />
            <span className="text-accent italic">Blindado</span> <br />
            <span className="text-lg md:text-3xl lg:text-4xl opacity-80 font-semibold tracking-tight block mt-2">Por la Palabra de Dios</span>
          </h1>
          
          <p className="text-base md:text-xl lg:text-2xl text-slate-300 mb-10 md:mb-12 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Esto no es solo un libro, es una <strong className="text-white font-bold">intervención espiritual</strong> para proteger tu mayor tesoro contra cualquier ataque.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center mb-12 md:mb-16">
            <a 
              href={checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto px-8 md:px-14 py-6 md:py-8 bg-accent text-slate-950 font-black text-xl md:text-2xl rounded-2xl transition-all transform hover:scale-105 active:scale-95 flex flex-col items-center justify-center gap-1 shadow-[0_20px_60px_rgba(217,119,6,0.4)] border-b-8 border-yellow-700 text-center"
            >
              <span className="flex items-center gap-3 text-shadow">
                BLINDAR MI HOGAR AHORA
                <ShieldCheck className="w-6 h-6 md:w-8 md:h-8" />
              </span>
              <span className="text-[9px] md:text-xs uppercase tracking-widest opacity-80 font-bold">Garantía de Satisfacción de 7 Días</span>
            </a>
          </div>

          <div className="flex items-center justify-center lg:justify-start gap-4 md:gap-6">
            <div className="flex -space-x-2 md:-space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-slate-900 bg-slate-800" alt="Usuario" />
              ))}
              <div className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-slate-900 bg-accent flex items-center justify-center text-slate-900 font-bold text-[9px] md:text-xs">+1.5k</div>
            </div>
            <p className="text-slate-400 text-[10px] md:text-sm font-bold uppercase tracking-tighter">Parejas restauradas este mes</p>
          </div>
        </div>

        {/* Lado Derecho: Revelación Visual */}
        <div className="order-1 lg:order-2 flex justify-center items-center">
          <div className="relative">
            {/* Brillo Sagrado */}
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-[80px] md:blur-[120px] animate-pulse"></div>
            
            {/* Capa de Alta Definición */}
            <div className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.7)] shimmer transform hover:rotate-1 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&q=75&w=1000" 
                alt="Alianzas - Matrimonio Blindado" 
                className="w-[280px] sm:w-[320px] md:w-[480px] lg:w-[520px] aspect-[2/3] object-cover"
                fetchpriority="high"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
              
              {/* Badge de Escudo Flotante */}
              <div className="absolute top-4 right-4 md:top-10 md:right-10 w-14 h-14 md:w-24 md:h-24 bg-white/10 backdrop-blur-2xl rounded-xl md:rounded-3xl border border-white/20 flex flex-col items-center justify-center shadow-2xl rotate-12">
                 <ShieldCheck className="w-6 h-6 md:w-10 md:h-10 text-accent mb-1" />
                 <span className="text-[5px] md:text-[8px] font-black uppercase text-white tracking-[0.2em]">Protección</span>
              </div>
            </div>

            {/* Elemento Flotante Móvil */}
            <div className="absolute -bottom-4 -left-2 md:-bottom-10 md:-left-10 glass-card p-3 md:p-6 rounded-xl md:rounded-[2rem] shadow-2xl flex items-center gap-3 md:gap-4 border-accent/30 animate-bounce">
              <div className="w-8 h-8 md:w-14 md:h-14 bg-accent rounded-lg md:rounded-2xl flex items-center justify-center shadow-lg">
                <Heart className="w-5 h-5 md:w-8 md:h-8 text-slate-950 fill-slate-950" />
              </div>
              <div>
                <div className="text-white font-black text-xs md:text-lg">Amor Inquebrantable</div>
                <div className="text-accent text-[7px] md:text-[10px] font-bold uppercase tracking-widest">Garantía Blindada</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-20 hidden md:block">
        <ChevronDown className="w-10 h-10 animate-bounce" />
      </div>
    </section>
  );
};
