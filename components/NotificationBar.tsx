
import React, { useState, useEffect } from 'react';
import { Timer, CheckCircle } from 'lucide-react';

export const NotificationBar: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(86400); // 24 hours in seconds
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    // Timer logic
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    // Scroll handling logic
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 10) {
        // Always show at the very top
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide
        setIsVisible(false);
      } else {
        // Scrolling up - show
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className={`sticky top-0 z-[100] bg-accent text-white py-2.5 px-4 shadow-lg border-b border-yellow-600 transition-transform duration-300 ease-in-out ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-[10px] sm:text-sm font-black text-slate-900">
        <div className="flex items-center gap-1.5 bg-white/25 px-3 py-1 rounded-md text-slate-950">
          <CheckCircle className="w-3.5 h-3.5" />
          DISPONIBLE AHORA
        </div>
        <div className="text-center tracking-tight uppercase">
          ⚡ OFERTA LIMITADA: eBook + Bonos con 80% de DESCUENTO
        </div>
        <div className="flex items-center gap-2 text-white bg-slate-950 px-4 py-1 rounded-full shadow-lg border border-white/10">
          <Timer className="w-4 h-4 text-accent" />
          <span className="font-mono text-sm md:text-base">{formatTime(timeLeft)}</span>
        </div>
      </div>
    </div>
  );
};