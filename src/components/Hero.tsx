/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, MessageCircle, ChevronDown } from 'lucide-react';

interface HeroProps {
  onBrowseClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onBrowseClick, onContactClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-bg via-brand-bg/95 to-brand-accent/20 py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      {/* Absolute decorative background blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-sage/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute top-1/2 -right-32 w-80 h-80 bg-brand-accent/30 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        
        {/* Left copy text block */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Slogan */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-serif text-2xl xs:text-3xl sm:text-4xl md:text-5xl text-brand-text font-light leading-[1.15]"
          >
            Peças únicas que contam<br className="hidden sm:inline" /> histórias com o <span className="text-brand-primary italic font-normal relative inline-block">
              acabamento perfeito
              <svg className="absolute left-0 bottom-0.5 w-full h-1.5 text-brand-primary/20" fill="none" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path stroke="currentColor" strokeWidth="8" d="M0,5 Q50,9 100,5" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xs sm:text-sm md:text-base text-brand-text/80 font-sans mt-4 max-w-xl leading-relaxed"
          >
            No Vivart's Ateliê transformamos tecidos nobres, algodão percal de alta densidade e bordados exclusivos em amor palpável. Especialista em ninhos ergonômicos acolhedores, enxovais personalizados sob medida, necessaires repletas de carinho e panos de prato de alto padrão com bicos artesanais em crochê.
          </motion.p>

          {/* Quick value props list */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 gap-x-3 gap-y-2 mt-5 lg:mt-8 w-full border-t border-brand-accent/30 pt-5"
          >
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-sage shrink-0" />
              <span className="text-[11px] sm:text-xs text-brand-text/90 font-medium">100% Algodão Premium</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
              <span className="text-[11px] sm:text-xs text-brand-text/90 font-medium">Bordados Personalizados</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
              <span className="text-[11px] sm:text-xs text-brand-primary font-semibold">Costura Reforçada</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-sage shrink-0" />
              <span className="text-[11px] sm:text-xs text-brand-text/90 font-medium">Antialérgicos de Verdade</span>
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-2.5 mt-6 sm:mt-8 w-full sm:w-auto"
          >
            <button
              onClick={onBrowseClick}
              id="btn-hero-browse"
              className="px-5 py-3 bg-brand-primary text-brand-bg rounded-md hover:bg-brand-hover hover:shadow-md transition-all text-[10px] font-bold uppercase tracking-widest cursor-pointer shadow-xs text-center flex items-center justify-center gap-1.5 flex-1 sm:flex-none"
            >
              Conhecer a Galeria
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onContactClick}
              id="btn-hero-contact"
              className="px-5 py-3 bg-brand-accent/25 text-brand-text border border-brand-accent/40 rounded-md hover:bg-brand-accent/50 transition-all text-[10px] font-bold uppercase tracking-widest cursor-pointer text-center flex items-center justify-center gap-1.5 flex-1 sm:flex-none"
            >
              <MessageCircle className="w-3.5 h-3.5 text-brand-primary" />
              Falar no WhatsApp
            </button>
          </motion.div>
        </div>

        {/* Right showcase image frame */}
        <div className="lg:col-span-5 flex justify-center items-center mt-6 lg:mt-0 relative px-4 w-full">
          {/* Framed decorative background elements */}
          <div className="absolute top-2 left-2 rotate-[4deg] w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] h-full rounded-t-full -z-10 opacity-70 border border-brand-accent/20 bg-brand-sage/20" />
          <div className="absolute -bottom-3 -left-3 rotate-[-2deg] w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] h-full rounded-t-full -z-10 border border-brand-primary/20 bg-brand-accent/40" />

          {/* Main Hero Photograph with impeccable styling */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="w-full max-w-[260px] xs:max-w-[300px] sm:max-w-[340px] rounded-t-full overflow-hidden border-4 border-brand-bg shadow-xl aspect-4/5 relative group shrink-0"
          >
            <img
              src="https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=800"
              alt="Artesanato infantil e ateliê acolhedor"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            {/* Elegant glassmorphism mini card over-layered */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-brand-bg/95 backdrop-blur-xs p-3 sm:p-4 rounded-md border border-brand-primary/20 shadow-md">
              <p className="text-[8px] sm:text-[9px] text-brand-primary font-bold tracking-[0.25em] uppercase">Vivart's Premium</p>
              <h4 className="font-serif text-brand-text font-light italic mt-0.5 text-sm sm:text-base">Mimos e Enxovais Singulares</h4>
              <p className="text-[10px] text-brand-text/70 mt-1 font-sans leading-tight">Confeccionados ponto a ponto sob rigoroso controle de costura.</p>
            </div>
          </motion.div>

          {/* Tiny decorative physical heart pin */}
          <div className="absolute top-1 right-2 sm:-top-1 sm:-right-1 bg-brand-bg p-1.5 shadow-md rounded-full border border-brand-primary/20">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-brand-primary text-brand-primary animate-pulse" />
          </div>
        </div>

      </div>
    </section>
  );
}
