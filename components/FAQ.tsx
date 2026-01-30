
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: "¿Para quién es este eBook?",
    a: "Para parejas que desean fortalecer su unión bajo principios bíblicos, ya sea para quienes están en una crisis profunda o para quienes simplemente desean prevenir problemas futuros."
  },
  {
    q: "¿Realmente funciona?",
    a: "Sí, porque no se basa en psicología humana superficial, sino en la Palabra de Dios, que es viva y eficaz. Aplicar los principios genera un cambio de atmósfera en el hogar."
  },
  {
    q: "¿Es 100% bíblico?",
    a: "Completamente. Todos los pilares y estrategias se basan en pasajes de las Escrituras, asegurando que estés construyendo sobre la roca."
  },
  {
    q: "¿Cómo recibo el acceso?",
    a: "Inmediatamente después de la confirmación del pago, recibirás un enlace de acceso en tu correo electrónico para descargar el eBook y todos los bonos."
  },
  {
    q: "¿Ayuda a quienes están en crisis?",
    a: "Especialmente para quienes están en crisis. El material se enfoca en la restauración, el perdón y cómo recuperar la paz cuando todo parece perdido."
  }
];

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white text-slate-950">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Preguntas Frecuentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
              <button 
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                {openIdx === idx ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
              </button>
              {openIdx === idx && (
                <div className="p-5 text-slate-600 bg-white border-t border-gray-100">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};