
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-3xl font-bold text-white mb-2 tracking-tighter">MATRIMONIO <span className="text-accent">BLINDADO</span></h3>
        <p className="text-accent/60 font-medium italic mb-10 text-sm">
          "Lo que Dios unió, no lo separe el hombre." — Mateo 19:6
        </p>
        
        <div className="h-px bg-white/5 w-full mb-10"></div>
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium">
          <p>© {new Date().getFullYear()} Matrimonio Blindado. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Términos de Uso</a>
            <a href="#" className="hover:text-accent transition-colors">Privacidad</a>
            <a href="#" className="hover:text-accent transition-colors">Soporte</a>
          </div>
        </div>
        
        <p className="mt-12 text-[10px] text-slate-600 max-w-2xl mx-auto leading-relaxed uppercase tracking-widest font-bold">
          Este sitio no es parte de Google o Facebook. Los resultados varían según la aplicación individual de los principios bíblicos.
        </p>
      </div>
    </footer>
  );
};