
import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Guarantee: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 text-slate-950">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-8 md:p-12 rounded-[2rem] shadow-sm border border-slate-200">
          <div className="shrink-0">
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 bg-accent rounded-full flex flex-col items-center justify-center text-white text-center p-4">
                <span className="text-4xl font-black">7</span>
                <span className="text-xs font-bold uppercase tracking-tighter leading-tight">Días de Garantía</span>
              </div>
              <ShieldCheck className="absolute -bottom-2 -right-2 w-12 h-12 text-green-500 fill-white" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">¡Riesgo Cero para ti!</h3>
            <p className="text-slate-600 leading-relaxed">
              Tenemos tanta confianza en el poder transformador de este material que ofrecemos una garantía incondicional de 7 días. Si por alguna razón sientes que el contenido no es para ti, solo envíanos un correo electrónico y te reembolsaremos el 100% de tu dinero, sin preguntas ni burocracia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};