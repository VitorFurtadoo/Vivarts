/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Product } from './types';
import { PRODUCTS } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { Sparkles, Star, ShieldCheck, HeartHandshake, Eye, ShoppingCart, ArrowRight, Clock, PackageCheck, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Visual states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('todos');
  const [availabilityFilter, setAvailabilityFilter] = useState<'todos' | 'encomenda' | 'pronta_entrega'>('todos');
  
  // Custom Catalogue states
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Load custom catalogue from local storage or fallback to default
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('vivarts-products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }
    } catch (err) {
      console.error('Falha ao acessar localStorage. Usando catálogo padrão:', err);
    }
  }, []);

  const handleSaveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    try {
      localStorage.setItem('vivarts-products', JSON.stringify(newProducts));
    } catch (err) {
      console.error('Falha ao salvar no localStorage:', err);
    }
  };

  // Smooth scrolling utility
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter products by active category and availability status
  const filteredProducts = products.filter(prod => {
    const matchesCategory = categoryFilter === 'todos' || prod.category === categoryFilter;
    const matchesAvailability = availabilityFilter === 'todos' || prod.availability === availabilityFilter;
    return matchesCategory && matchesAvailability;
  });

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text font-sans antialiased selection:bg-brand-accent selection:text-brand-text flex flex-col justify-between">
      
      {/* 1. Brand Header */}
      <Header 
        onAdminClick={() => setIsAdminOpen(true)}
      />

      {/* 2. Brand Hero Landing */}
      <Hero 
        onBrowseClick={() => scrollToSection('galeria-produtos')} 
        onContactClick={() => {
          scrollToSection('sobre-atelie');
        }} 
      />

      {/* 3. Core Brand Philosophy / Advantages Strip */}
      <section className="bg-brand-bg py-16 border-y border-brand-accent/40 shadow-xs relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] text-brand-primary font-bold tracking-[0.25em] uppercase mb-1 block">Alta Costura Criativa</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-brand-text font-light italic">O Segredo do Acabamento Impecável</h3>
            <p className="text-xs text-brand-text/60 mt-2 font-sans">Cada dobra, bico e ponto de bordado é planejado meticulosamente para oferecer durabilidade superior e segurança total para sua família.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Value Prop 1 */}
            <div className="p-6 bg-brand-bg rounded-md border border-brand-accent/35 flex flex-col items-center text-center">
              <div className="w-11 h-11 rounded-t-full bg-brand-accent/20 flex items-center justify-center text-brand-primary mb-3.5 border border-brand-accent/40">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-[10px] font-bold text-brand-text uppercase tracking-widest">Antialérgicos Reais</h4>
              <p className="text-[11px] text-brand-text/75 mt-1.5 leading-relaxed font-sans">
                Para bebês de pele ultra sensível, fazemos uso exclusivo de enchimentos sintéticos inertes e tecidos percal 100% algodão 200 fios.
              </p>
            </div>

            {/* Value Prop 2 */}
            <div className="p-6 bg-brand-bg rounded-md border border-brand-accent/35 flex flex-col items-center text-center">
              <div className="w-11 h-11 rounded-t-full bg-brand-accent/20 flex items-center justify-center text-brand-primary mb-3.5 border border-brand-accent/40">
                <Star className="w-5 h-5 fill-brand-primary" />
              </div>
              <h4 className="text-[10px] font-bold text-brand-text uppercase tracking-widest">Bordados Sinérgicos</h4>
              <p className="text-[11px] text-brand-text/75 mt-1.5 leading-relaxed font-sans">
                Processo com acabamento limpo por trás! Nosso bordado computadorizado possui películas seladoras que evitam comichões.
              </p>
            </div>

            {/* Value Prop 3 */}
            <div className="p-6 bg-brand-bg rounded-md border border-brand-accent/35 flex flex-col items-center text-center">
              <div className="w-11 h-11 rounded-t-full bg-brand-accent/20 flex items-center justify-center text-brand-primary mb-3.5 border border-brand-accent/40">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h4 className="text-[10px] font-bold text-brand-text uppercase tracking-widest">Higienização Fácil</h4>
              <p className="text-[11px] text-brand-text/75 mt-1.5 leading-relaxed font-sans">
                Nossos ninhos contam com zíperes de contorno total, ocultos e seguros. Você remove o refil em segundos e joga a capa na máquina.
              </p>
            </div>

            {/* Value Prop 4 */}
            <div className="p-6 bg-brand-bg rounded-md border border-brand-accent/35 flex flex-col items-center text-center">
              <div className="w-11 h-11 rounded-t-full bg-brand-accent/20 flex items-center justify-center text-brand-primary mb-3.5 border border-brand-accent/40">
                <Eye className="w-5 h-5" />
              </div>
              <h4 className="text-[10px] font-bold text-brand-text uppercase tracking-widest">Secagem Rápida</h4>
              <p className="text-[11px] text-brand-text/75 mt-1.5 leading-relaxed font-sans">
                Panos de prato em sacaria de trama "pé de galinha" de alta absorção. Toque rústico incomparável que seca louças logo na primeira passada.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Products Gallery System */}
      <section id="galeria-produtos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[10px] text-brand-primary font-bold tracking-[0.25em] uppercase mb-1 block">Catálogo Vivart's</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-text font-light italic">Nossa Vitrine de Produtos</h2>
          <p className="text-xs text-brand-text/60 mt-2 font-sans">
            Confeccionamos cada <strong className="text-brand-primary font-semibold">peça sob encomenda</strong> com afeto e exclusividade, além de contarmos com lindas opções a <strong className="text-brand-primary font-semibold">pronta entrega</strong> para envio imediato com todo capricho.
          </p>
        </div>

        {/* Interactive Toggle for Pronta Entrega */}
        <div className="flex flex-col items-center justify-center mb-10 gap-1.5">
          <button
            onClick={() => setAvailabilityFilter(availabilityFilter === 'pronta_entrega' ? 'todos' : 'pronta_entrega')}
            className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-brand-accent/60 hover:border-brand-primary/40 bg-transparent transition-all cursor-pointer group"
          >
            <div className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center transition-all duration-200 ${
              availabilityFilter === 'pronta_entrega'
                ? 'bg-brand-primary border-brand-primary text-brand-bg'
                : 'border-brand-accent group-hover:border-brand-primary/50 text-transparent'
            }`}>
              <svg className="w-2.5 h-2.5 stroke-[3]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-text/80 select-none">
              Apenas produtos Pronta Entrega
            </span>
          </button>
          <span className="text-[9px] font-medium tracking-wide text-brand-text/40 uppercase text-center max-w-sm">
            {availabilityFilter === 'pronta_entrega' 
              ? 'Mostrando somente peças em estoque para envio imediato' 
              : 'Mostrando catálogo completo incluindo encomendas personalizadas'}
          </span>
        </div>

        {/* Categories filtration buttons wrapper */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10 max-w-full">
          <button
            onClick={() => setCategoryFilter('todos')}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[9.5px] xs:text-[10px] font-bold uppercase tracking-widest rounded-md border cursor-pointer transition-all ${
              categoryFilter === 'todos'
                ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-xs'
                : 'bg-transparent text-brand-text border-brand-accent hover:bg-brand-accent/15'
            }`}
          >
            Todos os Produtos
          </button>
          
          <button
            onClick={() => setCategoryFilter('enxoval_bebe')}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[9.5px] xs:text-[10px] font-bold uppercase tracking-widest rounded-md border cursor-pointer transition-all ${
              categoryFilter === 'enxoval_bebe'
                ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-xs'
                : 'bg-transparent text-brand-text border-brand-accent hover:bg-brand-accent/15'
            }`}
          >
            👶 Enxoval de Bebê
          </button>
          
          <button
            onClick={() => setCategoryFilter('mesa_posta')}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[9.5px] xs:text-[10px] font-bold uppercase tracking-widest rounded-md border cursor-pointer transition-all ${
              categoryFilter === 'mesa_posta'
                ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-xs'
                : 'bg-transparent text-brand-text border-brand-accent hover:bg-brand-accent/15'
            }`}
          >
            🍽️ Mesa Posta
          </button>

          <button
            onClick={() => setCategoryFilter('cozinha')}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[9.5px] xs:text-[10px] font-bold uppercase tracking-widest rounded-md border cursor-pointer transition-all ${
              categoryFilter === 'cozinha'
                ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-xs'
                : 'bg-transparent text-brand-text border-brand-accent hover:bg-brand-accent/15'
            }`}
          >
            🍳 Cozinha
          </button>

          <button
            onClick={() => setCategoryFilter('necessaire_bolsas')}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 text-[9.5px] xs:text-[10px] font-bold uppercase tracking-widest rounded-md border cursor-pointer transition-all ${
              categoryFilter === 'necessaire_bolsas'
                ? 'bg-brand-primary text-brand-bg border-brand-primary shadow-xs'
                : 'bg-transparent text-brand-text border-brand-accent hover:bg-brand-accent/15'
            }`}
          >
            👛 Nécessaires e Bolsas
          </button>
        </div>

        {/* Dynamic products list grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 px-4">
            <p className="text-xs sm:text-sm text-brand-text/50 font-semibold uppercase tracking-wider">Nenhuma peça cadastrada nesta categoria com os filtros ativos.</p>
            <button
              onClick={() => {
                setCategoryFilter('todos');
                setAvailabilityFilter('todos');
              }}
              className="text-xs text-brand-primary underline mt-1.5 font-bold"
            >
              Exibir catálogo completo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(prod) => setSelectedProduct(prod)}
              />
            ))}
          </div>
        )}

      </section>

      {/* 5. Artisanal Profile / About The Studio Section */}
      <section id="sobre-atelie" className="bg-brand-accent/5 border-t border-brand-accent/35 py-16 sm:py-24 relative overflow-hidden">
        {/* Background micro grid */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none" 
          style={{ backgroundImage: 'radial-gradient(var(--color-brand-primary) 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} 
        />

        <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
          
          {/* Profile Card about Vivart's creator */}
          <div className="bg-brand-bg p-6 sm:p-8 rounded-md border border-brand-accent/40 shadow-xs relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              
              {/* Artisan Image Space */}
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="relative w-full max-w-[200px] md:max-w-none aspect-[4/5] rounded-md overflow-hidden border border-brand-accent/60 bg-[#FAF9F5] shadow-xs group">
                  <img
                    src="https://images.unsplash.com/photo-1556742561-97a7e6d2a901?auto=format&fit=crop&q=80&w=500&h=625"
                    alt="Artesã Nonata Furtado trabalhando"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-text/35 via-transparent to-transparent pointer-events-none" />
                </div>
                <span className="text-[8px] text-[#4A443F] font-bold uppercase tracking-[0.2em] mt-2.5 bg-brand-accent/20 px-2.5 py-1 rounded-xs">
                  Ateliê Vivart's
                </span>
              </div>

              {/* Text Details */}
              <div className="md:col-span-8 space-y-3">
                <div>
                  <span className="text-[10px] text-brand-primary font-bold tracking-[0.2em] uppercase mb-1 block">Nossa Alma</span>
                  <h3 className="font-serif text-2xl text-brand-text font-light italic">Sobre o Vivart's Ateliê</h3>
                </div>
                
                <p className="text-xs leading-relaxed text-brand-text/80 font-sans">
                  Fundado pelo desejo de confeccionar memórias têxteis fofinhas, o <strong>Vivart's Ateliê</strong> é fruto de uma artesã apaixonada por tecidos de fibras naturais puro algodão, acabamentos embutidos invisíveis e bicos geométricos de crochê em linha mercerizada.
                </p>
                
                <p className="text-xs leading-relaxed text-brand-text/70 font-sans italic border-l-2 border-brand-accent/40 pl-3.5 py-0.5">
                  "Não vendemos simplesmente costuras. Oferecemos segurança para que o recém-nascido desfrute de um sono sereno e reparador, necessaires inteligentes que salvam passeios e panos que deixam toda cozinha com cara de lar doce lar."
                </p>

                {/* Micro block signature */}
                <div className="flex items-center gap-3 border-t border-brand-accent/30 pt-3">
                  <div className="w-8 h-8 rounded-full bg-brand-accent/50 border border-brand-primary/30 flex items-center justify-center font-serif text-xs font-bold text-brand-primary shrink-0">N</div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-brand-text leading-tight">Artesã Nonata Furtado</span>
                    <span className="text-[9px] text-[#4A443F]/60 font-bold uppercase tracking-wider">Fundadora e Designer Chefe</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* FAQ accordeon listings */}
          <FAQ />

        </div>
      </section>

      {/* 6. Base Footer */}
      <Footer onAdminClick={() => setIsAdminOpen(true)} />

      {/* 7. Persistent Configuration Modal for adding customizations */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

      {/* 8. Admin Dashboard Console Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminDashboard
            products={products}
            onSaveProducts={handleSaveProducts}
            onClose={() => setIsAdminOpen(false)}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
