/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { 
  X, Plus, Trash2, Edit, ArrowUp, ArrowDown, 
  Lock, LogOut, RefreshCcw, Check, Upload, Image as ImageIcon,
  DollarSign, FileText, ShoppingBag, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminDashboardProps {
  products: Product[];
  onSaveProducts: (newProducts: Product[]) => void;
  onClose: () => void;
}

export default function AdminDashboard({ products, onSaveProducts, onClose }: AdminDashboardProps) {
  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('vivarts-admin-auth') === 'true';
    } catch (err) {
      console.error('Falha ao ler sessionStorage:', err);
      return false;
    }
  });
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Editing states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState<boolean>(false);
  const [imageUploadType, setImageUploadType] = useState<'url' | 'file'>('file');
  const [fileError, setFileError] = useState<string>('');

  // Temp form states
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<Product['category']>('enxoval_bebe');
  const [formDescription, setFormDescription] = useState('');
  const [formDetailedDescription, setFormDetailedDescription] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formAvailability, setFormAvailability] = useState<Product['availability']>('encomenda');
  const [formFeatures, setFormFeatures] = useState<string>('');
  const [formSpecs, setFormSpecs] = useState<string>('');
  const [formCare, setFormCare] = useState<string>('');

  // Handle local credentials
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password === 'admin123') {
      setIsLoggedIn(true);
      try {
        sessionStorage.setItem('vivarts-admin-auth', 'true');
      } catch (err) {
        console.error('Falha ao gravar sessionStorage:', err);
      }
      setLoginError('');
    } else {
      setLoginError('Credenciais incorretas. Use admin e admin123 para testar.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    try {
      sessionStorage.removeItem('vivarts-admin-auth');
    } catch (err) {
      console.error('Falha ao remover sessionStorage:', err);
    }
  };

  // Convert files to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) { // 2MB restriction
      setFileError('Imagem muito pesada! Escolha fotos de até 2MB para desempenho ideal.');
      return;
    }

    setFileError('');
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setFormImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Map category code to label
  const getCategoryLabel = (cat: Product['category']): string => {
    const map: Record<Product['category'], string> = {
      enxoval_bebe: 'Enxoval de Bebê',
      mesa_posta: 'Mesa Posta',
      cozinha: 'Cozinha',
      necessaire_bolsas: 'Nécessaires e Bolsas'
    };
    return map[cat] || 'Artesanato';
  };

  // Edit action
  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setIsCreatingNew(false);
    
    setFormName(product.name);
    setFormCategory(product.category);
    setFormDescription(product.description);
    setFormDetailedDescription(product.detailedDescription);
    setFormImage(product.image);
    setFormPrice(product.basePricePlaceholder || '');
    setFormAvailability(product.availability);
    setFormFeatures(product.features.join('\n'));
    setFormSpecs(product.specs.join('\n'));
    setFormCare(product.careInstructions?.join('\n') || '');
    setImageUploadType(product.image.startsWith('data:') ? 'file' : 'url');
  };

  // Create action Init
  const startCreate = () => {
    setEditingProduct(null);
    setIsCreatingNew(true);
    
    setFormName('');
    setFormCategory('enxoval_bebe');
    setFormDescription('Descrição curta elegante do produto...');
    setFormDetailedDescription('Descrição técnica detalhada com diferenciais do acabamento feito à mão...');
    setFormImage('');
    setFormPrice('A partir de R$ 90,00');
    setFormAvailability('encomenda');
    setFormFeatures('Suave ao toque do recém-nascido\nFeito em tecido de algodão premium\nZiper invisible de alta duração');
    setFormSpecs('Medida ideal aproximada\nComposição: Tricoline 100% Algodão Nobre');
    setFormCare('Lavar à mão com carinho\nSecagem à sombra');
    setImageUploadType('file');
  };

  // Save changes to current list (either edit or write new)
  const saveProductForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    const formattedProduct: Product = {
      id: editingProduct ? editingProduct.id : `prod-${Date.now()}`,
      name: formName,
      category: formCategory,
      categoryLabel: getCategoryLabel(formCategory),
      description: formDescription,
      detailedDescription: formDetailedDescription,
      image: formImage || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800', // default cover fallback
      basePricePlaceholder: formPrice || 'Preço Sob Consulta',
      availability: formAvailability,
      isCustomizable: true,
      features: formFeatures.split('\n').filter(line => line.trim() !== ''),
      specs: formSpecs.split('\n').filter(line => line.trim() !== ''),
      careInstructions: formCare.split('\n').filter(line => line.trim() !== '')
    };

    let updatedProducts: Product[];
    if (isCreatingNew) {
      updatedProducts = [formattedProduct, ...products];
    } else {
      updatedProducts = products.map(p => p.id === formattedProduct.id ? formattedProduct : p);
    }

    onSaveProducts(updatedProducts);
    setEditingProduct(null);
    setIsCreatingNew(false);
  };

  // Delete product action
  const deleteProduct = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta peça do catálogo?')) {
      const updated = products.filter(p => p.id !== id);
      onSaveProducts(updated);
    }
  };

  // Reorganise Catalogue: Move Up
  const moveUp = (index: number) => {
    if (index === 0) return;
    const reordered = [...products];
    const item = reordered[index];
    reordered[index] = reordered[index - 1];
    reordered[index - 1] = item;
    onSaveProducts(reordered);
  };

  // Reorganise Catalogue: Move Down
  const moveDown = (index: number) => {
    if (index === products.length - 1) return;
    const reordered = [...products];
    const item = reordered[index];
    reordered[index] = reordered[index + 1];
    reordered[index + 1] = item;
    onSaveProducts(reordered);
  };

  // Restore factory settings
  const resetToFactory = () => {
    if (window.confirm('Atenção: Isso reverterá o catálogo para o portfólio de produtos inicial do Vivarts Ateliê. Deseja prosseguir?')) {
      onSaveProducts(PRODUCTS);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-brand-text/50 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-brand-bg w-full max-w-5xl rounded-md border border-brand-accent/60 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Modal Header */}
        <div className="bg-brand-text text-brand-bg px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-brand-primary" />
            <h2 className="font-serif text-lg font-light tracking-wider italic">
              Painel de Gestão do Catálogo <span className="text-brand-primary font-normal not-italic text-sm">Vivart's</span>
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="text-brand-bg/60 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        {!isLoggedIn ? (
          /* Authentication Form Gate */
          <div className="flex-1 overflow-y-auto py-16 px-4 max-w-md mx-auto w-full flex flex-col justify-center">
            <div className="bg-brand-accent/5 rounded-md border border-brand-accent/30 p-8 space-y-6">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 bg-brand-text text-brand-primary rounded-t-full flex items-center justify-center mx-auto border border-brand-accent/40 mb-3">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl italic font-light text-brand-text">Acesso Restrito</h3>
                <p className="text-xs text-brand-text/50">Digite as credenciais da artesã para organizar seu catálogo</p>
              </div>

              {loginError && (
                <div className="bg-red-50 text-red-700 text-[11px] p-3 rounded-md border border-red-100 font-medium">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Usuário</label>
                  <input 
                    type="text" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ex: admin"
                    className="w-full bg-brand-bg border border-brand-accent/50 rounded-sm px-3.5 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Senha</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-brand-bg border border-brand-accent/50 rounded-sm px-3.5 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-primary hover:bg-brand-hover text-brand-bg text-[10px] font-bold uppercase tracking-widest py-3 rounded-md transition-all cursor-pointer shadow-xs"
                >
                  Entrar no Painel
                </button>
              </form>

              {/* Informative credentials notice to test */}
              <div className="bg-amber-50/50 text-amber-800 text-[10px] p-3 rounded-sm border border-amber-200/50 flex flex-col gap-1">
                <span className="font-bold">🔑 Credenciais de Teste:</span>
                <span>Username: <strong className="font-mono">admin</strong></span>
                <span>Password: <strong className="font-mono">admin123</strong></span>
              </div>
            </div>
          </div>
        ) : (
          /* Active Administration Panel Console */
          <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
            
            {/* Left sidebar / control sheet: Listing of products with sorting controls */}
            <div className="w-full md:w-5/12 border-b md:border-b-0 md:border-r border-brand-accent/40 flex flex-col max-h-[40vh] md:max-h-none overflow-hidden">
              {/* Sidebar Header toolbar */}
              <div className="p-4 bg-brand-accent/10 border-b border-brand-accent/30 flex justify-between items-center sm:gap-2 shrink-0">
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-brand-text">Catálogo ({products.length})</h4>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={startCreate}
                    className="bg-brand-primary hover:bg-brand-hover text-brand-bg text-[9px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-sm flex items-center gap-1 cursor-pointer transition-all"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Nova Peça</span>
                  </button>
                  <button
                    onClick={resetToFactory}
                    title="Restaurar Fábrica Original"
                    className="bg-brand-bg hover:bg-brand-accent/20 border border-brand-accent text-brand-text text-[9px] font-bold uppercase tracking-wider p-1.5 rounded-sm flex items-center justify-center cursor-pointer transition-all"
                  >
                    <RefreshCcw className="w-3.5 h-3.5 text-brand-primary" />
                  </button>
                </div>
              </div>

              {/* Scrollable list of products inside catalogue */}
              <div className="flex-1 overflow-y-auto divide-y divide-brand-accent/20">
                {products.length === 0 ? (
                  <div className="p-8 text-center text-xs text-brand-text/50 italic">
                    Nenhum produto cadastrado. Clique em "Nova Peça" para fundar o catálogo!
                  </div>
                ) : (
                  products.map((p, index) => (
                    <div 
                      key={p.id}
                      className={`p-3 flex items-center gap-3 transition-colors ${
                        (editingProduct?.id === p.id) ? 'bg-brand-accent/25' : 'hover:bg-brand-accent/5'
                      }`}
                    >
                      {/* Photographic thumbnail indicator with cover safe check */}
                      <div className="w-12 h-12 rounded-sm border border-brand-accent/40 bg-brand-accent/10 overflow-hidden shrink-0">
                        {p.image ? (
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="w-full h-full object-cover" 
                            onError={(e) => {
                              // generic fallback
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800';
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-brand-primary">
                            <ImageIcon className="w-4 h-4" />
                          </div>
                        )}
                      </div>

                      {/* Info & Metadata */}
                      <div className="flex-1 min-w-0">
                        <span className="text-[8px] font-bold text-brand-primary uppercase tracking-widest">{p.categoryLabel}</span>
                        <h5 className="text-[11px] font-medium text-brand-text truncate leading-tight">{p.name}</h5>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] text-brand-text/60 font-semibold">{p.basePricePlaceholder}</span>
                          <span className={`text-[8px] font-extrabold px-1 rounded-xs uppercase tracking-wider border ${
                            p.availability === 'pronta_entrega' 
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-100'
                              : 'bg-amber-50 text-amber-800 border-amber-100'
                          }`}>
                            {p.availability === 'pronta_entrega' ? 'Pronta' : 'Encomenda'}
                          </span>
                        </div>
                      </div>

                      {/* Direction sorting and management buttons */}
                      <div className="flex gap-1 shrink-0">
                        <button
                          onClick={() => moveUp(index)}
                          disabled={index === 0}
                          title="Mover para cima"
                          className="p-1 rounded-sm text-brand-text hover:bg-brand-accent/25 disabled:opacity-20 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => moveDown(index)}
                          disabled={index === products.length - 1}
                          title="Mover para baixo"
                          className="p-1 rounded-sm text-brand-text hover:bg-brand-accent/25 disabled:opacity-20 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => startEdit(p)}
                          title="Editar Detalhes"
                          className="p-1 rounded-sm text-[#826a57] hover:bg-brand-accent/25 cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          title="Apagar Peça"
                          className="p-1 rounded-sm text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Administrative session footer bar */}
              <div className="p-4 bg-brand-text text-brand-bg border-t border-brand-accent/20 flex justify-between items-center shrink-0">
                <span className="text-[9px] font-bold text-brand-primary uppercase tracking-widest">Sessão Autenticada</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sair</span>
                </button>
              </div>
            </div>

            {/* Right Form panel: Specific details editor */}
            <div className="flex-1 p-6 overflow-y-auto bg-brand-accent/5">
              {isCreatingNew || editingProduct ? (
                <form onSubmit={saveProductForm} className="space-y-6">
                  <div className="border-b border-brand-accent/30 pb-4 flex justify-between items-center">
                    <h3 className="font-serif text-lg italic text-brand-text font-light">
                      {isCreatingNew ? '🌟 Cadastrar Nova Peça no Catálogo' : `📝 Editando: ${editingProduct?.name}`}
                    </h3>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(null);
                          setIsCreatingNew(false);
                        }}
                        className="bg-white hover:bg-brand-accent/15 text-brand-text select-none text-[10px] font-bold uppercase tracking-widest px-4 py-2 border border-brand-accent/40 rounded-md cursor-pointer transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="bg-brand-primary hover:bg-brand-hover text-brand-bg text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-md cursor-pointer transition-all shadow-xs flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Salvar Peça</span>
                      </button>
                    </div>
                  </div>

                  {/* Top Level properties layout */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Nome do Produto</label>
                      <input 
                        type="text" 
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="Ex: Ninho Rosa Antigo Luxo"
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-brand-primary font-medium text-brand-text"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Preço ou Estimado (Texto)</label>
                      <input 
                        type="text" 
                        value={formPrice}
                        onChange={(e) => setFormPrice(e.target.value)}
                        placeholder="Ex: A partir de R$ 195,00"
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Categoria Principal</label>
                      <select
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value as Product['category'])}
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text h-9 font-medium"
                      >
                        <option value="enxoval_bebe">👶 Enxoval de Bebê</option>
                        <option value="mesa_posta">🍽️ Mesa Posta</option>
                        <option value="cozinha">🍳 Cozinha (Panos de Prato, Luva, Avental)</option>
                        <option value="necessaire_bolsas">👛 Nécessaires e Bolsas</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Disponibilidade</label>
                      <div className="flex gap-2.5 mt-1">
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold select-none">
                          <input 
                            type="radio" 
                            name="availability" 
                            value="encomenda" 
                            checked={formAvailability === 'encomenda'}
                            onChange={() => setFormAvailability('encomenda')}
                            className="text-brand-primary focus:ring-brand-primary h-3.5 w-3.5"
                          />
                          <span>⏳ Sob Encomenda</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold select-none">
                          <input 
                            type="radio" 
                            name="availability" 
                            value="pronta_entrega" 
                            checked={formAvailability === 'pronta_entrega'}
                            onChange={() => setFormAvailability('pronta_entrega')}
                            className="text-brand-primary focus:ring-brand-primary h-3.5 w-3.5"
                          />
                          <span>🚚 Pronta Entrega</span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Image Attachment handler with uploader and url preview */}
                  <div className="bg-brand-bg p-4 rounded-md border border-brand-accent/35 space-y-3">
                    <div className="flex justify-between items-center border-b border-brand-accent/20 pb-2">
                      <span className="text-[10px] uppercase tracking-widest font-bold text-brand-text/75 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5 text-brand-primary" />
                        Anexar Imagem da Peça
                      </span>
                      <div className="flex bg-brand-accent/10 p-0.5 rounded-sm">
                        <button
                          type="button"
                          onClick={() => setImageUploadType('file')}
                          className={`px-3 py-1 text-[9px] font-bold uppercase rounded-sm cursor-pointer ${
                            imageUploadType === 'file' ? 'bg-brand-primary text-brand-bg' : 'text-brand-text/60'
                          }`}
                        >
                          Enviar Arquivo (Local)
                        </button>
                        <button
                          type="button"
                          onClick={() => setImageUploadType('url')}
                          className={`px-3 py-1 text-[9px] font-bold uppercase rounded-sm cursor-pointer ${
                            imageUploadType === 'url' ? 'bg-brand-primary text-brand-bg' : 'text-brand-text/60'
                          }`}
                        >
                          Colar Link (Web)
                        </button>
                      </div>
                    </div>

                    {fileError && (
                      <div className="bg-amber-50 text-amber-800 text-[10px] p-2 rounded-sm border border-amber-200/40">
                        {fileError}
                      </div>
                    )}

                    {imageUploadType === 'file' ? (
                      <div className="flex items-center justify-center w-full">
                        <label className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-md border-brand-accent/50 hover:bg-brand-accent/5 transition-colors cursor-pointer relative">
                          <div className="flex flex-col items-center justify-center pt-3 pb-3">
                            <Upload className="w-6 h-6 text-brand-primary/80 mb-1.5" />
                            <p className="text-[10px] text-brand-text/60 font-bold uppercase tracking-wider">Clique para fazer upload de foto</p>
                            <p className="text-[8px] text-brand-text/40 mt-0.5">JPEG ou PNG (Ideal até 1.5MB)</p>
                          </div>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleFileChange}
                            className="hidden" 
                          />
                        </label>
                      </div>
                    ) : (
                      <div>
                        <input 
                          type="url" 
                          value={formImage}
                          onChange={(e) => setFormImage(e.target.value)}
                          placeholder="Cole o endereço da imagem aqui (Ex: https://...)"
                          className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                        />
                      </div>
                    )}

                    {/* Image Preview Box */}
                    {formImage && (
                      <div className="flex items-center gap-3.5 pt-1.5">
                        <div className="w-16 h-16 rounded-md border border-brand-accent overflow-hidden bg-brand-accent/10 grow-0 shrink-0">
                          <img 
                            src={formImage} 
                            alt="Visualização" 
                            className="w-full h-full object-cover" 
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800';
                            }}
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] font-bold text-emerald-800 uppercase tracking-widest flex items-center gap-1">
                            <Check className="w-3 h-3 text-emerald-600" /> Imagem Carregada Corretamente
                          </span>
                          <span className="text-[9px] text-brand-text/50 truncate max-w-[280px]">
                            {formImage.startsWith('data:') ? 'Arquivo de imagem local embutido (Base64)' : formImage}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Standard Short and Detailed Descriptions */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Descrição Curta (Vitrine)</label>
                      <textarea 
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        placeholder="Uma breve frase chamativa para o produto na lista geral"
                        rows={2}
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-brand-text/60 mb-1">Descrição Detalhada Exclusória (Modal Técnico)</label>
                      <textarea 
                        value={formDetailedDescription}
                        onChange={(e) => setFormDetailedDescription(e.target.value)}
                        placeholder="Explique o amor de cada ponto de costura, as matérias-primas e a estrutura do acabamento artesanal..."
                        rows={4}
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm px-3 py-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                        required
                      />
                    </div>
                  </div>

                  {/* Lists / Arrays: specs, features, care instructions */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-brand-bg p-4 rounded-md border border-brand-accent/35">
                    <div>
                      <div className="flex flex-col mb-1">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/75">Diferenciais e Benefícios</label>
                        <span className="text-[8px] text-brand-text/40">(Uma frase por linha)</span>
                      </div>
                      <textarea 
                        value={formFeatures}
                        onChange={(e) => setFormFeatures(e.target.value)}
                        placeholder="Ex: Enchimento antialérgico&#10;Toque macio de algodão"
                        rows={4}
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm p-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                      />
                    </div>

                    <div>
                      <div className="flex flex-col mb-1">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/75">Especificações Técnicas</label>
                        <span className="text-[8px] text-brand-text/40">(Uma frase por linha)</span>
                      </div>
                      <textarea 
                        value={formSpecs}
                        onChange={(e) => setFormSpecs(e.target.value)}
                        placeholder="Ex: Medidas: 85cm x 55cm&#10;Tecido: Tecido Tricoline 100% Algodão"
                        rows={4}
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm p-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                      />
                    </div>

                    <div>
                      <div className="flex flex-col mb-1">
                        <label className="text-[10px] uppercase tracking-widest font-bold text-brand-text/75">Cuidados e Lavagem</label>
                        <span className="text-[8px] text-brand-text/40">(Uma frase por linha)</span>
                      </div>
                      <textarea 
                        value={formCare}
                        onChange={(e) => setFormCare(e.target.value)}
                        placeholder="Ex: Lavar exclusivamente à mão&#10;Secagem plana à sombra"
                        rows={4}
                        className="w-full bg-brand-bg border border-brand-accent/40 rounded-sm p-2 text-xs focus:outline-none focus:border-brand-primary text-brand-text"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-3.5 pt-4 border-t border-brand-accent/30">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsCreatingNew(false);
                      }}
                      className="bg-white hover:bg-brand-accent/15 text-brand-text select-none text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 border border-brand-accent/40 rounded-md cursor-pointer transition-colors"
                    >
                      Descartar Alterações
                    </button>
                    <button
                      type="submit"
                      className="bg-brand-primary hover:bg-brand-hover text-brand-bg text-[10px] font-bold uppercase tracking-widest px-6 py-2.5 rounded-md cursor-pointer transition-all shadow-xs flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>Salvar Alterações do Produto</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Static view when no product is selected for editing */
                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3.5 py-24">
                  <div className="w-14 h-14 rounded-full bg-brand-accent/25 flex items-center justify-center text-brand-primary border border-brand-accent/45">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg text-brand-text italic font-light">Selecione uma peça ou adicione nova</h4>
                  <p className="text-[11px] text-brand-text/60 max-w-sm">
                    No menu ao lado esquerdo você pode ordenar a exibição arrastando-as usando os botões subir/descer (Arrumizar Vitrine), clicar no ícone de lápis para alterar dados de preço, fotos ou disponibilidade, ou excluir itens descontinuados.
                  </p>
                  <button
                    onClick={startCreate}
                    className="bg-brand-primary hover:bg-brand-hover text-brand-bg text-[10px] font-bold uppercase tracking-widest px-5 py-2.5 rounded-md cursor-pointer inline-flex items-center gap-1 mt-4 shadow-xs transition-all"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Adicionar Novo Produto</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        )}
      </motion.div>
    </div>
  );
}
