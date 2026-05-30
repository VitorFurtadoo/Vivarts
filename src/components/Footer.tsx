/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, MapPin, Mail, Sparkles } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer({ onAdminClick }: { onAdminClick?: () => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-text text-brand-bg pt-12 pb-8 border-t border-brand-accent/20 relative font-sans">
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-brand-primary via-brand-accent to-brand-primary/60" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand identity */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            {/* Elegant luxury stitched tag incorporating her official logo */}
            <div className="bg-[#FAF9F6] p-4 rounded-md border border-[#E9E4DB] flex justify-center items-center shadow-sm w-36 shrink-0">
              <BrandLogo className="w-full h-auto" showSlogan={true} />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-light tracking-wide italic text-brand-bg">
                Vivart's <span className="text-brand-primary font-normal not-italic">Ateliê</span>
              </h3>
              <p className="text-xs text-brand-bg/85 font-sans leading-relaxed max-w-xs">
                Artesanato de luxo, costura criativa de excelência e tecidos hipoalergênicos selecionados. Criando enxovais personalizados sob medida, ninhos ergonômicos e panos de prato de acabamento impecável em Paragominas, PA.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest bg-brand-primary/10 border border-brand-primary/30 rounded-sm py-1.5 px-3.5 inline-block text-brand-primary font-bold">
            <Sparkles className="w-3 h-3 shrink-0 text-brand-primary" />
            <span>Encomendas abertas para todo o Brasil</span>
          </div>
        </div>

        {/* Categories navigation */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold tracking-widest text-brand-primary uppercase">O que Confeccionamos</h4>
          <ul className="space-y-1.5 text-xs text-brand-bg/75">
            <li className="hover:text-brand-primary transition-colors cursor-pointer flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-brand-primary" /> Ninhos Redutores Extra Conforto
            </li>
            <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-brand-primary" /> Enxovais Personalizados com Bordado
            </li>
            <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-brand-primary" /> Necessaires Térmicas e Matelassê
            </li>
            <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-brand-primary" /> Panos de Prato com Crochê Royale
            </li>
          </ul>
        </div>

        {/* Contact info channels */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold tracking-widest text-brand-primary uppercase">Atendimento ao Cliente</h4>
          <ul className="space-y-2 text-xs text-brand-bg/70">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
              <span>Atelier Privado em Paragominas, PA<br /><span className="text-[10px] text-brand-bg/50">Envios para todo o Brasil</span></span>
            </li>
            <li className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-brand-primary" />
              <a href="#" className="hover:text-brand-primary transition-colors">@vivarts.atelie</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-primary" />
              <a href="mailto:contato@vivartsatelie.com" className="hover:text-brand-primary transition-colors">contato@vivartsatelie.com</a>
            </li>
          </ul>
        </div>

      </div>

      {/* Sub footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-brand-bg/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-wider text-brand-bg/60">
        <p>&copy; {currentYear} Vivart's Ateliê. Estética e Sensibilidade em cada detalhe.</p>
        <div className="flex items-center gap-4">
          {onAdminClick && (
            <button 
              onClick={onAdminClick}
              className="hover:text-brand-primary transition-colors cursor-pointer uppercase tracking-wider text-[10px] font-bold"
            >
              🔐 Área Administrativa
            </button>
          )}
          <p className="text-[9px] text-brand-bg/50 uppercase tracking-wider">
            Feito à mão com acabamento impecável.
          </p>
        </div>
      </div>
    </footer>
  );
}
