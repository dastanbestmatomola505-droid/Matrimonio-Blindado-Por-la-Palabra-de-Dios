
import React from 'react';
import { ShieldCheck, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  const checkoutUrl = "https://pay.hotmart.com/Y104183239R?checkoutMode=10";

  return (
    <section id="details" className="py-24 bg-slate-950 text-white border-y border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-xl text-sm font-black mb-6 border border-accent/20 tracking-widest uppercase">
            <Sparkles className="w-4 h-4" />
            LO QUE VAS A DESCUBRIR
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight text-shadow-gold">
            La Armadura para tu <span className="text-accent italic">Matrimonio</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Muchas parejas intentan resolver problemas espirituales con herramientas humanas. <strong>Matrimonio Blindado</strong> te enseña a usar la autoridad que ya te ha sido dada.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Lado del Texto */}
          <div className="space-y-10 order-2 lg:order-1">
            <div className="relative p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-sm">
              <h3 className="text-2xl md:text-3xl font-bold text-accent mb-6">
                Sal de la defensiva y empieza a reinar en tu hogar.
              </h3>
              
              <ul className="space-y-6">
                {[
                  { t: "Blindaje de Pensamientos", d: "Cómo evitar que el enemigo siembre dudas en tu cónyuge." },
                  { t: "El Ciclo de la Honra", d: "Restaura el respeto mutuo mediante el principio bíblico de sumisión amorosa." },
                  { t: "Oración Inquebrantable", d: "Aprende a orar estratégicamente para cerrar todas las brechas espirituales." },
                  { t: "Perdón de Sangre", d: "Libérate de heridas del pasado que bloquean el flujo de bendiciones hoy." }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center shrink-0 mt-1">
                      <CheckCircle2 className="w-4 h-4 text-slate-950" />
                    </div>
                    <div>
                      <span className="block text-white font-black text-lg">{item.t}</span>
                      <span className="text-slate-400 text-sm leading-relaxed">{item.d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <a 
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-4 px-12 py-7 bg-accent hover:bg-yellow-500 text-slate-950 font-black text-2xl rounded-2xl shadow-[0_15px_50px_rgba(251,191,36,0.3)] transition-all transform hover:scale-105 active:scale-95 border-b-4 border-yellow-700"
              >
                QUIERO MI ACCESO AHORA
                <ShieldCheck className="w-7 h-7" />
              </a>
            </div>
          </div>

          {/* Lado de la Imagen */}
          <div className="relative group order-1 lg:order-2">
            <div className="relative rounded-[3rem] overflow-hidden border border-white/10 aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=70&w=1000" 
                alt="Anillos y Luz" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[6000ms]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              
              {/* Mockup del Libro */}
              <div className="absolute inset-0 flex items-center justify-center p-12">
                 <div className="bg-white/5 backdrop-blur-md p-1 rounded-2xl shadow-2xl border border-white/20 transform -rotate-6 group-hover:rotate-0 transition-transform duration-700">
                    <div className="w-48 h-64 bg-slate-800 rounded-xl flex flex-col items-center justify-center text-center p-4">
                       <BookOpen className="w-12 h-12 text-accent mb-4" />
                       <div className="text-white font-black text-sm leading-tight uppercase">Matrimonio Blindado</div>
                       <div className="text-accent text-[8px] font-bold mt-2 tracking-widest">POR LA PALABRA</div>
                    </div>
                 </div>
              </div>
            </div>

            {/* Badge de Confianza */}
            <div className="absolute -bottom-10 -right-4 bg-white text-slate-950 p-6 rounded-3xl shadow-2xl border border-slate-100 z-30 hidden sm:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div>
                  <div className="font-black text-sm uppercase leading-none">Método Probado</div>
                  <div className="text-[10px] font-bold text-slate-400 mt-1 italic">+1,500 Parejas Restauradas</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
