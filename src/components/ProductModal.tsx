/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product, FabricPattern } from '../types';
import { FABRIC_PATTERNS } from '../data';
import { X, Sparkles, AlertCircle, Info, ListTodo, ShieldAlert, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  const [quantity, setQuantity] = useState<number>(1);
  const [embroideryName, setEmbroideryName] = useState<string>('');
  const [hasEmbroidery, setHasEmbroidery] = useState<boolean>(false);
  const [selectedPattern, setSelectedPattern] = useState<string>(
    product.category === 'mesa_posta' 
      ? 'jardim-silvestre' 
      : product.category === 'cozinha' 
        ? 'trigo-campones' 
        : 'safari-minimalista'
  );
  const [notes, setNotes] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'info' | 'specs' | 'care'>('info');
  const [imageSrc, setImageSrc] = useState<string>(product.image);

  React.useEffect(() => {
    if (product) {
      setImageSrc(product.image);
    }
  }, [product?.image, product]);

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

  // Filter fabric patterns that correspond to product category
  const filteredPatterns = FABRIC_PATTERNS.filter(pat => {
    if (product.category === 'cozinha' || product.category === 'mesa_posta') {
      return pat.category === 'cozinha' || pat.category === 'geral';
    }
    return pat.category === 'bebe' || pat.category === 'geral';
  });

  const customVirtualPattern: FabricPattern = {
    id: 'falar-artesa-outra-estampa',
    name: 'Ver outra estampa (Artesã)',
    category: 'geral',
    colorPreview: 'bg-gradient-to-tr from-amber-200 via-rose-200 to-teal-100',
    patternDescription: 'Fale com a artesã pelo WhatsApp para escolher outras opções sob medida (prazo mais estendido por conta do frete do tecido).'
  };

  const patternsToDisplay: FabricPattern[] = [
    ...filteredPatterns,
    customVirtualPattern
  ];

  const getPatternName = (id: string) => {
    if (id === 'falar-artesa-outra-estampa') {
      return 'Outra Estampa (Definir com Artesã - sob encomenda)';
    }
    const pat = FABRIC_PATTERNS.find(p => p.id === id);
    return pat ? pat.name : id;
  };

  const handleOrderWhatsApp = () => {
    const chosenPatternName = product.isCustomizable ? getPatternName(selectedPattern) : 'Padrão Coordenado';
    const embroideryText = (product.isCustomizable && hasEmbroidery)
      ? embroideryName.trim() || '(Não preenchido)'
      : 'Sem bordado';

    let msg = `🌸 *ENCOMENDA VIVART'S ATELIÊ* 🌸\n`;
    msg += `--------------------------------------------------\n`;
    msg += `Olá Nonata! Gostaria de encomendar a seguinte peça artesanal:\n\n`;
    msg += `*Produto:* ${product.name}\n`;
    msg += `*Quantidade:* ${quantity} un.\n`;
    
    if (product.isCustomizable) {
      msg += `*Bordado:* ${embroideryText}\n`;
      msg += `*Estampa/Tema:* ${chosenPatternName}\n`;
    }
    
    if (notes.trim()) {
      msg += `*Detalhes adicionais:* "${notes.trim()}"\n`;
    }
    
    msg += `\n*Preço Base Ref:* ${product.basePricePlaceholder}\n`;
    msg += `--------------------------------------------------\n`;
    msg += `⚠️ Aguardo seu retorno para combinarmos a personalização final e calcularmos o prazo e frete para entrega!`;

    const encodedText = encodeURIComponent(msg);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=559188549857&text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const chosenPatternObject = patternsToDisplay.find(p => p.id === selectedPattern);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-text/60 backdrop-blur-xs overflow-y-auto">
      {/* Overlay to exit */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} id="modal-overlay"></div>

      {/* Main dialog box container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 15 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="bg-brand-bg w-full max-w-4xl rounded-md overflow-hidden shadow-2xl border border-brand-accent/40 relative z-10 flex flex-col max-h-[90vh] md:max-h-[85vh]"
      >
        {/* Header Close button */}
        <button
          onClick={onClose}
          id="btn-close-modal"
          className="absolute top-4 right-4 p-2 rounded-full bg-brand-bg text-brand-text hover:bg-brand-accent/30 border border-brand-accent/40 transition-all cursor-pointer z-20 shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal body container - split left image and right settings scrollable */}
        <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
          
          {/* Left panel: Sticky product photographic preview and details */}
          <div className="md:col-span-5 bg-brand-bg border-b md:border-b-0 md:border-r border-brand-accent/40 p-5 sm:p-6 flex flex-col">
            <div className="rounded-md overflow-hidden shadow-xs border border-brand-accent/30 aspect-square bg-brand-accent/15 max-h-[280px] md:max-h-none flex-shrink-0 m-2 flex items-center justify-center">
              <img
                src={imageSrc}
                alt={product.name}
                className="w-full h-full object-cover max-sm:object-contain max-sm:bg-brand-bg/85 max-sm:p-1"
                referrerPolicy="no-referrer"
                onError={handleImageError}
              />
            </div>

            {/* Quick summary metrics */}
            <div className="mt-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[9px] font-bold text-brand-primary tracking-[0.2em] uppercase">{product.categoryLabel}</span>
                <h2 className="font-serif text-xl sm:text-2xl text-brand-text font-light italic mt-1 leading-tight">{product.name}</h2>
                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                  <span className="text-[11px] text-brand-primary font-semibold bg-brand-accent/25 px-2.5 py-1 rounded-sm uppercase tracking-wider">
                    Estimado: {product.basePricePlaceholder}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider border ${
                    product.availability === 'pronta_entrega'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-amber-50/95 text-amber-800 border-amber-200/80'
                  }`}>
                    {product.availability === 'pronta_entrega' ? '🚚 Pronta Entrega' : '⏳ Sob Encomenda'}
                  </span>
                </div>

                {/* Technical / Detail tabs */}
                <div className="flex border-b border-brand-accent/40 mt-5 text-[10px] font-bold tracking-widest uppercase text-brand-text/50">
                  <button
                    type="button"
                    onClick={() => setActiveTab('info')}
                    className={`pb-1.5 mr-4 transition-all border-b-1 cursor-pointer ${
                      activeTab === 'info' ? 'border-brand-primary text-brand-primary' : 'border-transparent hover:text-brand-text'
                    }`}
                  >
                    Descrição
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('specs')}
                    className={`pb-1.5 mr-4 transition-all border-b-1 cursor-pointer ${
                      activeTab === 'specs' ? 'border-brand-primary text-brand-primary' : 'border-transparent hover:text-brand-text'
                    }`}
                  >
                    Detalhes
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('care')}
                    className={`pb-1.5 mr-4 transition-all border-b-1 cursor-pointer ${
                      activeTab === 'care' ? 'border-brand-primary text-brand-primary' : 'border-transparent hover:text-brand-text'
                    }`}
                  >
                    Cuidados
                  </button>
                </div>

                {/* Dynamic tab contents */}
                <div className="mt-3 text-xs leading-relaxed text-brand-text/80 max-h-[220px] overflow-y-auto pr-1">
                  {activeTab === 'info' && (
                    <div>
                      <p className="mb-2 font-sans">{product.detailedDescription}</p>
                      <div className="bg-brand-sage/10 border-l border-brand-sage p-2.5 rounded-r-sm mt-3">
                        <p className="text-[10px] font-bold text-brand-text uppercase tracking-widest mb-1.5 flex items-center gap-1">
                          <ListTodo className="w-3 h-3 text-brand-sage" /> Acabamento Primoroso:
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-[11px] font-sans">
                          {product.features.map((feat, i) => (
                            <li key={i}>{feat}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === 'specs' && (
                    <div>
                      <ul className="space-y-2 font-sans">
                        {product.specs.map((spec, i) => (
                          <li key={i} className="flex justify-between py-1 border-b border-brand-accent/20">
                            <span className="font-semibold text-brand-text">{spec.split(':')[0]}:</span>
                            <span className="text-right text-brand-text/80">{spec.split(':')[1] || 'Sim'}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeTab === 'care' && (
                    <div>
                      <p className="font-bold text-[10px] uppercase tracking-widest mb-2 flex items-center gap-1 text-brand-primary">
                        <ShieldAlert className="w-3.5 h-3.5 text-brand-primary" /> Preservação Artesanal:
                      </p>
                      <ul className="list-decimal pl-4 space-y-1.5 font-sans">
                        {product.careInstructions?.map((ins, i) => (
                          <li key={i}>{ins}</li>
                        )) || (
                          <li>Lavar delicadamente com sabão neutro e secar à sombra para prolongar a maciez do algodão.</li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Scrolling configuration options */}
          <div className="md:col-span-7 p-6 sm:p-8 overflow-y-auto">
            <h3 className="font-serif text-lg text-brand-text font-light italic border-b border-brand-accent/40 pb-2 mb-5 flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-brand-primary" />
              Personalize Seu Mimo Exclusivo
            </h3>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              {/* Customization variables ONLY if isCustomizable is true */}
              {product.isCustomizable ? (
                <>
                  {/* Optional Embroidery Toggle Flag */}
                  <div className="flex flex-col gap-1.5 p-3.5 bg-brand-accent/15 border border-brand-accent/35 rounded-sm">
                    <label className="flex items-center gap-2.5 cursor-pointer relative">
                      <input
                        type="checkbox"
                        checked={hasEmbroidery}
                        onChange={(e) => setHasEmbroidery(e.target.checked)}
                        className="w-4.5 h-4.5 accent-brand-primary cursor-pointer rounded-sm"
                      />
                      <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#4A443F] select-none">
                        Adicionar bordado personalizado opcional
                      </span>
                    </label>
                    <p className="text-[9px] text-[#4A443F]/60 font-sans pl-7">
                      Marque se deseja bordar o nome do bebê ou iniciais na peça <span className="text-brand-primary font-bold">(sujeito a acréscimo de valor)</span>.
                    </p>
                  </div>

                  {/* Name embroidery input (Animates with height) */}
                  <AnimatePresence>
                    {hasEmbroidery && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden flex flex-col gap-1 pr-1 pb-2"
                      >
                        <label htmlFor="custom-name" className="text-[10px] uppercase tracking-widest text-[#4A443F] font-bold flex items-center gap-1.5 mt-2">
                          Nome / Iniciais para Bordar:
                        </label>
                        <input
                          type="text"
                          id="custom-name"
                          placeholder="Ex: Alice Rocha, O & G"
                          value={embroideryName}
                          onChange={(e) => setEmbroideryName(e.target.value)}
                          className="bg-transparent border-b border-brand-accent py-2 text-sm focus:outline-none focus:border-brand-primary rounded-none text-brand-text font-medium"
                        />
                        <p className="text-[9px] text-[#4A443F]/60 font-sans mt-1">Confeccionado em bordado eletrônico computadorizado refinado com linha acetinada de alto brilho.</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Fabric pattern grids selector */}
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#4A443F] font-bold block mb-2.5">
                      Selecione a Estampa / Coordenada:
                    </span>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {patternsToDisplay.map((pat) => (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => setSelectedPattern(pat.id)}
                          className={`flex items-start gap-2.5 p-2.5 rounded-md text-left border cursor-pointer transition-all ${
                            selectedPattern === pat.id
                              ? 'border-brand-primary bg-brand-primary/10 shadow-xs'
                              : 'border-brand-accent bg-transparent hover:bg-brand-accent/15'
                          }`}
                        >
                          {/* Square preview with custom color */}
                          <div className={`w-7 h-7 rounded-sm shrink-0 ${pat.colorPreview} border border-brand-primary/20 flex items-center justify-center shadow-xs`}>
                            {selectedPattern === pat.id && (
                              <svg className="w-4 h-4 text-brand-text" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          {/* Info block */}
                          <div className="flex flex-col">
                            <span className="text-xs font-bold text-brand-text">{pat.name}</span>
                            <span className="text-[10px] text-brand-text/60 line-clamp-1 leading-tight mt-0.5 font-sans">{pat.patternDescription}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Active description box */}
                    {chosenPatternObject && (
                      <div className="mt-3 p-3 bg-brand-sage/10 border border-brand-sage/20 rounded-md flex items-start gap-1.5">
                        <Info className="w-4 h-4 text-brand-sage shrink-0 mt-0.5" />
                        <div className="text-[11px] leading-tight text-brand-text font-sans">
                          <span className="font-semibold text-brand-primary">Tema Selecionado:</span> {chosenPatternObject.patternDescription}
                        </div>
                      </div>
                    )}

                    {/* Alert for extended deadline when ordering custom print fabric */}
                    {selectedPattern === 'falar-artesa-outra-estampa' && (
                      <div className="mt-3 text-[10px] text-amber-800 bg-amber-50 border border-amber-200/80 p-2.5 rounded-sm flex items-start gap-1.5 font-sans leading-normal">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold uppercase tracking-wider">Prazo Estendido pelo Frete</p>
                          <p className="mt-0.5">
                            Por ser um tecido sob medida e exclusivo, o Ateliê Vivart's precisará fazer o pedido da estampa de um fornecedor parceiro. Esse frete adicional aumentará ligeiramente o prazo final da sua encomenda.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="p-4 bg-brand-sage/10 border border-brand-sage/20 rounded-md flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-brand-sage shrink-0 mt-0.5" />
                  <div className="text-xs text-brand-text font-sans">
                    <p className="font-bold text-brand-primary uppercase tracking-[0.05em]">Barrado Artesanal Padrão</p>
                    <p className="mt-1">Esta peça possui barrado de tecido em estampa selecionada ou crochê de alto padrão. Caso prefira algum tom específico, digite abaixo.</p>
                  </div>
                </div>
              )}

              {/* Special instructions / notes */}
              <div className="flex flex-col gap-1">
                <label htmlFor="custom-notes" className="text-[10px] uppercase tracking-widest text-[#4A443F] font-bold block">
                  Desejos de Cores ou Customizações Complementares:
                </label>
                <textarea
                  id="custom-notes"
                  rows={2}
                  maxLength={180}
                  placeholder="Ex: Gostaria de alterar o bico de crochê para azul marinho, fazer com bico mais largo..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-transparent border border-brand-accent p-3 text-sm focus:outline-none focus:border-brand-primary h-20 resize-none text-brand-text"
                />
                <p className="text-[9px] text-[#4A443F]/60 font-sans mt-1">Confeccionaremos cada detalhe do bico e fitulado conforme sua indicação.</p>
              </div>

              {/* Lower buy controls */}
              <div className="border-t border-brand-accent/40 pt-5 flex items-center justify-between gap-4">
                {/* Quantity adjustments */}
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-brand-text/50 uppercase tracking-widest mb-1">Quantidade</span>
                  <div className="flex items-center gap-1 border border-brand-primary/30 p-1 rounded-md bg-transparent">
                    <button
                      type="button"
                      onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                      className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-brand-accent text-brand-text font-bold text-sm select-none cursor-pointer transition-colors"
                    >
                      -
                    </button>
                    <span className="px-3.5 text-xs font-bold text-brand-text min-w-[20px] text-center font-sans">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(prev => prev + 1)}
                      className="w-7 h-7 flex items-center justify-center rounded-sm hover:bg-brand-accent text-brand-text font-bold text-sm select-none cursor-pointer transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Confirm submit to estimative */}
                <div className="flex-1 max-w-xs self-end">
                  <button
                    type="button"
                    onClick={handleOrderWhatsApp}
                    id="btn-add-modal"
                    className="w-full py-3.5 bg-brand-primary text-brand-bg rounded-md hover:bg-brand-hover transition-all text-[10px] font-bold uppercase tracking-widest text-center cursor-pointer flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5 text-brand-bg" />
                    Encomendar via WhatsApp
                  </button>
                </div>
              </div>

            </form>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
