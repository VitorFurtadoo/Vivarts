/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(prev => (prev === idx ? null : idx));
  };

  return (
    <div className="bg-brand-bg rounded-md p-6 sm:p-8 border border-brand-accent/40 shadow-xs">
      <div className="flex items-center gap-2 mb-6 border-b border-brand-accent/30 pb-3">
        <HelpCircle className="w-5 h-5 text-brand-primary" />
        <div>
          <h3 className="font-serif text-lg sm:text-xl text-brand-text font-light italic">Dúvidas Frequentes</h3>
          <p className="text-[10px] text-brand-text/60 font-sans uppercase tracking-wider">Encomendas, lavagem especial de algodão e prazos</p>
        </div>
      </div>

      <div className="space-y-3.5">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div 
              key={idx} 
              className="border border-brand-accent/30 rounded-md overflow-hidden bg-brand-bg transition-all"
            >
              <button
                type="button"
                onClick={() => toggleIndex(idx)}
                className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer transition-colors hover:bg-brand-accent/15"
              >
                <span className="text-xs sm:text-sm font-bold text-brand-text pr-4 flex items-center gap-2 font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                  {item.question}
                </span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-brand-primary shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-brand-text/40 shrink-0" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-brand-accent/10 text-xs text-brand-text/80 leading-relaxed font-sans">
                      {item.answer}
                      {item.category === 'Customização' && (
                        <div className="mt-3 p-2.5 bg-brand-sage/10 border border-brand-sage/20 rounded-sm flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-brand-sage" />
                          <span className="text-[10px] text-brand-text font-semibold">Consulte-nos sobre a estampa perfeita para seu enxovado!</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
