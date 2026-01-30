
import React from 'react';
import { Cross, Flame, Shield, Users, ArrowRight, Sparkles } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const checkoutUrl = "https://pay.hotmart.com/Y104183239R?checkoutMode=10";

  return (
    <section className="py-16 md:py-24 bg-white text-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Lado de Imagen de Alto Impacto */}
          <div className="w-full lg:w-1/2 relative">
             <div className="relative group mx-auto max-w-[450px] lg:max-w-none">
                {/* Aura de Luz Brillante */}
                <div className="absolute inset-0 bg-accent/20 rounded-[2.5rem] md:rounded-[3rem] blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-1000"></div>
                
                {/* Decoraciones de Destellos */}
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-yellow-200/30 rounded-full blur-[50px] animate-pulse"></div>
                <div className="absolute top-1/4 -left-6 text-accent animate-bounce delay-100">
                  <Sparkles className="w-10 h-10 md:w-16 md:h-16 opacity-30" />
                </div>

                <img 
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=70&w=1000" 
                  alt="Restauración y Corazón" 
                  className="rounded-[2.5rem] md:rounded-[3rem] shadow-[0_30px_80px_rgba(0,0,0,0.15)] w-full h-[400px] md:h-[650px] object-cover relative z-10 border-4 md:border-8 border-white transition-transform duration-700 group-hover:scale-[1.01]"
                  loading="lazy"
                />
                
                {/* Badge Central Flotante */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-slate-950 text-white p-6 md:p-10 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-2 md:border-4 border-accent flex flex-col items-center">
                    <Cross className="w-8 h-8 md:w-14 md:h-14 text-accent mb-1 animate-pulse" />
                    <span className="text-[8px] md:text-xs font-black tracking-[0.3em] md:tracking-[0.4em] uppercase">Blindado</span>
                </div>

                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-full blur-[60px] animate-pulse delay-500"></div>
             </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl md:text-6xl font-black text-slate-900 mb-6 md:mb-8 tracking-tight leading-tight">
              El Único Camino Hacia la <span className="text-accent underline decoration-yellow-400">Paz Real</span>
            </h2>
            
            <p className="text-base md:text-xl text-slate-600 mb-10 md:mb-12 leading-relaxed font-medium">
              Mientras el mundo ofrece consejos vacíos y pasajeros, nosotros entregamos las <strong>llaves eternas</strong> de la Palabra de Dios que han sostenido familias por milenios.
            </p>

            <div className="space-y-6 md:space-y-10">
              {[
                { 
                  icon: <Shield />, 
                  t: "Base Teológica Inquebrantable", 
                  d: "Ningún método humano supera la sabiduría del Creador del matrimonio." 
                },
                { 
                  icon: <Flame />, 
                  t: "Práctica Radical", 
                  d: "Aprende a orar y actuar estratégicamente en menos de 15 min al día." 
                },
                { 
                  icon: <Users />, 
                  t: "Comunidad de Protección", 
                  d: "No estás solo. Únete a miles que ya han elegido la restauración." 
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 md:gap-6 group">
                  <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 bg-accent/10 rounded-xl md:rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-slate-950 transition-all duration-300 shadow-sm">
                    {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6 md:w-8 md:h-8" })}
                  </div>
                  <div>
                    <h4 className="text-lg md:text-2xl font-black text-slate-900 mb-1 md:mb-2">{item.t}</h4>
                    <p className="text-slate-500 text-sm md:text-lg leading-relaxed">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 md:mt-16 text-center lg:text-left">
               <a 
                 href={checkoutUrl}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="inline-flex items-center gap-3 text-accent font-black text-lg md:text-2xl hover:translate-x-3 transition-transform group"
               >
                  Ver planes de blindaje <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
               </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
