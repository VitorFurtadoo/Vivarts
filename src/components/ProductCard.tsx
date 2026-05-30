/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';
import { Heart, Search, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  key?: React.Key;
}

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  const [imageSrc, setImageSrc] = React.useState(product.image);

  React.useEffect(() => {
    setImageSrc(product.image);
  }, [product.image]);

  const handleImageError = () => {
    if (product.category === 'enxoval_bebe') {
       setImageSrc('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800');
    } else if (product.category === 'cozinha') {
       setImageSrc('https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800');
    } else if (product.category === 'mesa_posta') {
       setImageSrc('https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800');
    } else {
       setImageSrc('https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="bg-brand-bg rounded-md overflow-hidden border border-brand-accent/40 shadow-xs hover:shadow-md hover:border-brand-primary/60 transition-all flex flex-col group h-full relative"
    >
      {/* Clean rectangular image container */}
      <div className="relative aspect-4/3 overflow-hidden bg-brand-accent/15 rounded-md m-4 border border-brand-accent/30 flex items-center justify-center">
        <img
          src={imageSrc}
          alt={product.name}
          className="w-full h-full object-cover max-sm:object-contain max-sm:bg-brand-bg/85 max-sm:p-1 group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
          onError={handleImageError}
        />
        
        {/* Category tag ribbon */}
        <span className="absolute top-3 left-3 px-2.5 py-1 bg-brand-bg/95 backdrop-blur-xs text-[9px] font-bold text-brand-text rounded-full border border-brand-primary/25 uppercase tracking-widest shadow-xs">
          {product.categoryLabel}
        </span>

        {/* Availability badge */}
        <span className={`absolute bottom-3 left-3 px-2 py-0.5 text-[9px] font-bold rounded-sm border uppercase tracking-widest shadow-xs ${
          product.availability === 'pronta_entrega'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
            : 'bg-amber-50/95 text-amber-800 border-amber-200/80'
        }`}>
          {product.availability === 'pronta_entrega' ? '🚚 Pronta Entrega' : '⏳ Sob Encomenda'}
        </span>

        {/* Customization available tag */}
        {product.isCustomizable && (
          <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 bg-brand-bg/90 backdrop-blur-xs text-[9px] font-semibold text-brand-text rounded-full border border-brand-sage/30">
            <Sparkles className="w-2.5 h-2.5 text-brand-sage" />
            Personalizável
          </span>
        )}

        {/* Hover zoom magnifying overlay */}
        <div className="absolute inset-0 bg-brand-text/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <div className="bg-brand-bg p-3 rounded-full text-brand-text shadow-lg scale-90 group-hover:scale-100 transition-transform">
            <Search className="w-5 h-5 text-brand-primary" />
          </div>
        </div>
      </div>

      {/* Card Information block */}
      <div className="px-5 pb-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Product title */}
          <h3 className="font-serif text-lg text-brand-text font-light italic tracking-tight mb-2 group-hover:text-brand-primary transition-colors">
            {product.name}
          </h3>
          
          {/* Short narrative description */}
          <p className="text-xs text-brand-text/75 line-clamp-2 mb-4 font-sans leading-relaxed">
            {product.description}
          </p>

          {/* Miniature premium checklist */}
          <ul className="space-y-1.5 mb-4">
            {product.features.slice(0, 2).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-[11px] text-brand-text/80 leading-tight">
                <span className="text-brand-primary font-bold text-xs mt-[-2px]">•</span>
                <span className="line-clamp-1">{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Lower footer grid of the card */}
        <div className="border-t border-brand-accent/30 pt-4 mt-2">
          <div className="flex justify-between items-center gap-2 mb-3">
            <div className="flex flex-col">
              <span className="text-[9px] text-brand-text/60 uppercase tracking-widest">Orçamento Estimado</span>
              <span className="text-sm font-semibold text-brand-primary mt-0.5">
                {product.basePricePlaceholder}
              </span>
            </div>
            <span className="text-[9px] uppercase tracking-wider text-brand-sage bg-brand-sage/10 px-2.5 py-0.5 rounded-sm font-semibold">
              Alto Padrão
            </span>
          </div>

          <button
            onClick={() => onSelect(product)}
            id={`btn-view-${product.id}`}
            className="w-full py-2.5 bg-transparent text-brand-text border border-brand-primary/45 rounded-md hover:bg-brand-primary hover:text-brand-bg hover:border-brand-primary transition-all text-[10px] font-bold uppercase tracking-widest text-center cursor-pointer shadow-xs flex items-center justify-center gap-1.5"
          >
            Ver Escolhas & Customizar
          </button>
        </div>
      </div>
    </motion.div>
  );
}
