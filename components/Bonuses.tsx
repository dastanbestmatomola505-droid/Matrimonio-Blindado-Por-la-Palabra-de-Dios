
import React from 'react';
import { Gift, CalendarDays, MessageSquareHeart, Sparkles, CheckCircle2 } from 'lucide-react';

const bonuses = [
  {
    title: "BONO 1: Devocional de 7 Días para Parejas",
    description: "Un plan de acción diario con oraciones específicas para hacer juntos y reavivar la llama que parecía extinguida.",
    value: "$19.00",
    icon: <CalendarDays className="w-12 h-12" />,
    features: ["Oraciones guiadas", "Reflexiones profundas", "Acción práctica diaria"]
  },
  {
    title: "BONO 2: Guía de Oración para Blindar el Hogar",
    description: "Manual para cerrar todas las brechas espirituales en cada habitación de tu casa, expulsando toda discordia y confusión.",
    value: "$14.00",
    icon: <MessageSquareHeart className="w-12 h-12" />,
    features: ["Versículos de protección", "Mapa de paz en el hogar", "Protección para los hijos"]
  }
];

export const Bonuses: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-3 mb-8 text-accent font-black uppercase tracking-[0.4em] text-sm">
          <Gift className="w-6 h-6 animate-pulse" />
          REGALOS ESPECIALES GRATIS
        </div>
        
        <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white text-shadow-gold">
          No solo recibes el libro...
        </h2>
        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-20 font-light">
          Al asegurar tu copia hoy, te entregaré personalmente estos <span className="text-accent font-bold">2 bonos exclusivos</span> que acelerarán tu restauración.
        </p>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {bonuses.map((bonus, idx) => (
            <div key={idx} className="group relative p-12 rounded-[3rem] bg-white/5 border border-white/10 text-left hover:border-accent/40 transition-all duration-500 hover:shadow-[0_40px_100px_rgba(251,191,36,0.1)]">
              <div className="absolute -top-6 right-10 bg-accent text-slate-950 px-8 py-2 rounded-2xl text-sm font-black shadow-xl tracking-tighter transform group-hover:scale-110 transition-transform">
                GRATIS HOY
              </div>
              
              <div className="text-accent mb-8 group-hover:scale-110 transition-transform duration-500">
                {bonus.icon}
              </div>
              
              <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight text-white group-hover:text-accent transition-colors">
                {bonus.title}
              </h3>
              
              <p className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed font-medium">
                {bonus.description}
              </p>

              <ul className="space-y-4 mb-8">
                {bonus.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 font-bold uppercase tracking-wider text-xs">
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest line-through">
                  VALOR REAL: {bonus.value}
                </div>
                <div className="flex items-center gap-2 text-accent font-black">
                  <Sparkles className="w-4 h-4" />
                  TU AHORRO
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};