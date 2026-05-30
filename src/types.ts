/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  category: 'enxoval_bebe' | 'mesa_posta' | 'cozinha' | 'necessaire_bolsas';
  categoryLabel: string;
  description: string;
  detailedDescription: string;
  image: string;
  features: string[];
  specs: string[];
  isCustomizable: boolean;
  basePricePlaceholder?: string;
  careInstructions?: string[];
  availability: 'encomenda' | 'pronta_entrega';
}

export interface QuoteItem {
  id: string; // Unique ID for multiple configurations of same product
  product: Product;
  quantity: number;
  embroideryName: string; // Optional custom baby name
  chosenPattern: string;  // Selected fabric pattern
  notes: string;          // Individual piece notes
}

export interface FabricPattern {
  id: string;
  name: string;
  category: 'bebe' | 'geral' | 'cozinha';
  colorPreview: string; // Tailwind class representing the color
  patternDescription: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}
