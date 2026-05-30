/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Heart, Shovel as Needle, ShoppingBag, MapPin, Phone, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  onAdminClick?: () => void;
}

export default function Header({ onAdminClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-brand-bg/90 backdrop-blur-md border-b border-brand-accent/40 transition-shadow">
      {/* Top micro utilities bar */}
      <div className={`bg-brand-text text-brand-bg px-4 text-center text-xs font-sans tracking-widest uppercase transition-all duration-300 overflow-hidden ${scrolled ? 'max-h-0 py-0 opacity-0 pointer-events-none' : 'max-h-[80px] py-1.5 sm:py-2 opacity-100'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1">
          <span className="flex items-center gap-1.5 text-[9px] sm:text-xs justify-center font-medium">
            <Heart className="w-3 h-3 fill-brand-primary text-brand-primary shrink-0" />
            Costura Criativa • Feito de todo coração Cl 3:23
          </span>
          <div className="flex flex-wrap justify-center sm:justify-end gap-3 sm:gap-4 text-[9px] sm:text-[10px] opacity-90">
            <span className="flex items-center gap-1 font-medium">
              <MapPin className="w-3 h-3 text-brand-primary shrink-0" /> Paragominas, PA
            </span>
            <span className="hidden md:flex items-center gap-1 font-medium">
              <Phone className="w-3 h-3 text-brand-primary shrink-0" /> Atendimento via WhatsApp
            </span>
            {onAdminClick && (
              <button 
                onClick={onAdminClick}
                className="flex items-center gap-1 hover:text-brand-primary transition-colors cursor-pointer border-l border-brand-bg/25 pl-3 font-bold text-[9px] sm:text-[10px]"
              >
                <Lock className="w-2.5 h-2.5 text-brand-primary shrink-0" />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4 transition-all duration-300 ${scrolled ? 'py-1 sm:py-1.5' : 'py-2.5 sm:py-3.5'}`}>
        {/* Navigation decorator */}
        <nav className="hidden md:flex gap-6 text-[10px] uppercase tracking-widest font-sans font-semibold">
          <a href="#galeria-produtos" className="text-brand-text hover:text-brand-primary transition-colors border-b border-brand-primary/70 pb-0.5">Coleções</a>
          <a href="#sobre-atelie" className="text-brand-text/60 hover:text-brand-primary transition-colors pb-0.5">Dúvidas</a>
          <a href="#sobre-atelie" className="text-brand-text/60 hover:text-brand-primary transition-colors pb-0.5">Sobre o Ateliê</a>
        </nav>

        {/* Elegant Logo Area */}
        <div className="flex flex-col items-center justify-center select-none py-1 md:absolute md:left-1/2 md:-translate-x-1/2 z-10 shrink-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <BrandLogo 
              className={`transition-all duration-300 ${scrolled ? 'w-18 xs:w-20 sm:w-28 md:w-32' : 'w-24 xs:w-28 sm:w-38 md:w-44'}`} 
              showSlogan={false} 
            />
          </motion.div>
        </div>

        {/* Elegant Inquiry Cart Trigger Button */}
        <motion.div 
          animate={{ 
            opacity: scrolled ? 0 : 1, 
            scale: scrolled ? 0.8 : 1,
            pointerEvents: scrolled ? 'none' : 'auto' 
          }}
          transition={{ duration: 0.25 }}
          className="ml-auto md:ml-auto md:relative shrink-0"
        >
          <a
            href="https://api.whatsapp.com/send?phone=559188549857&text=Ol%C3%A1%20Nonata%21%20Gostaria%20de%20saber%20mais%20sobre%20as%20pe%C3%A7as%20artesanais%20do%20Vivart%27s%20Ateli%C3%AA."
            target="_blank"
            rel="noreferrer"
            id="btn-header-whatsapp"
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border border-brand-primary/40 bg-brand-bg text-brand-text hover:bg-brand-accent/20 transition-all text-[9.5px] sm:text-[10px] font-bold tracking-widest relative group cursor-pointer shadow-xs uppercase font-sans"
          >
            <div className="absolute inset-0 bg-brand-accent/5 rounded-full -m-[1px]" />
            <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-brand-primary group-hover:animate-bounce shrink-0" />
            <span className="hidden xs:inline">Falar com Artesã</span>
            <span className="xs:hidden">WhatsApp</span>
          </a>
        </motion.div>
      </div>
    </header>
  );
}
