
import React from 'react';
import { BookOpen, CheckCircle2, Zap, Target } from 'lucide-react';

const benefits = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Contenido del eBook",
    items: [
      "Los 7 pilares del blindaje espiritual",
      "Identificar ataques invisibles a la pareja",
      "El poder del perdón práctico diario",
      "Comunicación que edifica y no destruye"
    ]
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Beneficios Prácticos",
    items: [
      "Fin de las discusiones sin propósito",
      "Restauración de la intimidad emocional",
      "Herramientas para resolución de conflictos",
      "Organización espiritual de la rutina del hogar"
    ]
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Transformación Espiritual",
    items: [
      "Nuevo nivel de oración en conjunto",
      "Paz profunda independientemente de las crisis",
      "Alineación de la pareja con el propósito divino",
      "Fortalecimiento de la fe individual y mutua"
    ]
  }
];

export const WhatYouGet: React.FC = () => {
  return (
    <section className="py-20 bg-white text-slate-950">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Lo que recibirás</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Todo lo que necesitas para romper el ciclo de peleas y entrar en un tiempo de restauración real.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-slate-950">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{benefit.title}</h3>
              <ul className="space-y-3">
                {benefit.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};