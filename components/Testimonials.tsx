
import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Ana Claudia S.",
    location: "São Paulo",
    text: "Estábamos al borde del divorcio. El eBook me enseñó a mirar a mi marido a través de los ojos de Dios. Hoy nuestro hogar es diferente, mucho más ligero.",
    rating: 5
  },
  {
    name: "Marcos V.",
    location: "Curitiba",
    text: "Como hombre, pensaba que blindar el matrimonio era solo proveer económicamente. Este material me abrió los ojos a la protección espiritual. Lo recomiendo totalmente.",
    rating: 5
  },
  {
    name: "Juliana y Roberto",
    location: "Brasilia",
    text: "Práctico y bíblico. Los bonos de oración cambiaron nuestra rutina. Dejamos de pelear por cosas triviales y volvimos a disfrutar estar juntos.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50 text-slate-950">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Lo que dicen las parejas restauradas</h2>
          <p className="text-slate-600">Historias reales de quienes decidieron invertir en el mayor tesoro que poseen.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg relative">
              <div className="absolute -top-4 left-8 bg-blue-600 text-white p-2 rounded-lg shadow-md">
                <Quote className="w-5 h-5" />
              </div>
              <div className="flex gap-1 mb-4 text-accent">
                {[...Array(rev.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed">"{rev.text}"</p>
              <div>
                <div className="font-bold text-slate-900">{rev.name}</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">{rev.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};