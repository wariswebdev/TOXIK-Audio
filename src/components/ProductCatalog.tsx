/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, ShieldCheck, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { products } from '../data';

interface ProductCatalogProps {
  selectedCategory: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories';
  setSelectedCategory: (category: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories') => void;
  onSelectProduct: (product: Product) => void;
  setView: (view: 'home' | 'pdp' | 'about' | 'support' | 'shop') => void;
}

export default function ProductCatalog({
  selectedCategory,
  setSelectedCategory,
  onSelectProduct,
  setView,
}: ProductCatalogProps) {
  
  const handleProductClick = (product: Product) => {
    onSelectProduct(product);
    setView('pdp');
  };

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const categories = [
    { id: 'all', label: 'All Gears' },
    { id: 'over-ear', label: 'Over-Ear' },
    { id: 'earbuds', label: 'Earbuds' },
    { id: 'apparel', label: 'Apparel' },
    { id: 'accessories', label: 'Accessories' }
  ];

  return (
    <div className="bg-[#000000] py-16 md:py-20 select-none font-sans" id="product-catalog-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row header */}
        <div className="border-b border-white/10 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase block">
              ⚡ ACTIVE REGISTRY BROADHEETS
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase font-display mt-2">
              TOXIK Audio Depot
            </h1>
          </div>
          
          {/* Categories Selector list */}
          <div className="flex flex-wrap gap-2 font-mono text-xs select-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 border text-[10px] font-bold uppercase transition-all tracking-wider focus:outline-none ${
                  selectedCategory === cat.id
                    ? 'bg-[#39FF14] text-black border-[#39FF14]'
                    : 'bg-black text-gray-400 border-white/10 hover:border-gray-700 hover:text-white'
                }`}
                id={`filter-tab-${cat.id}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8" id="catalog-products-grid">
          {filteredProducts.map((p) => {
            return (
              <div
                key={p.id}
                onClick={() => handleProductClick(p)}
                className="group relative bg-[#0A0A0A] border border-white/10 hover:border-[#39FF14] p-4 flex flex-col hover:cursor-pointer transition-all duration-300"
                id={`catalog-card-${p.id}`}
              >
                {/* Glowing outline simulation */}
                <div className="absolute inset-0 border border-transparent group-hover:border-[#39FF14] pointer-events-none transition-all duration-300 group-hover:shadow-[inset_0_0_15px_rgba(57,255,20,0.15)] m-1" />

                {/* Product image wrapper */}
                <div className="aspect-square w-full bg-[#000000] p-1 border border-zinc-950 flex items-center justify-center overflow-hidden relative mb-5">
                  <img
                    src={p.images.lime[0]}
                    alt={p.name}
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-103 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {p.id === 'venom-x' && (
                    <div className="absolute top-2.5 left-2.5 bg-black/80 border border-[#39FF14] px-2 py-0.5 text-[8px] font-mono text-[#39FF14] flex items-center uppercase font-bold">
                      <Flame className="w-3 h-3 text-[#39FF14] mr-1" />
                      FLAGSHIP SPEED
                    </div>
                  )}
                </div>

                {/* Product Metadata */}
                <div className="flex-1 flex flex-col justify-between space-y-3 font-mono">
                  <div className="space-y-1">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest font-semibold block">
                      Category // {p.category}
                    </span>
                    <h3 className="text-sm font-extrabold text-white uppercase group-hover:text-[#39FF14] transition-colors duration-200 truncate pr-2">
                      {p.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10">
                    <span className="text-sm font-bold text-white group-hover:text-[#39FF14] transition-colors leading-none">
                      ${p.price.toFixed(2)}
                    </span>
                    <div className="flex items-center text-[10px] text-[#39FF14] font-bold space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ShoppingCart className="w-3.5 h-3.5 fill-[#39FF14] border-0" />
                      <span>INSPECT DEPOT</span>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        
        {/* Empty records block */}
        {filteredProducts.length === 0 && (
          <div className="py-20 text-center text-xs font-mono text-gray-500 uppercase border border-dashed border-white/10 bg-[#0A0A0A]">
            ⚠️ Containment archives under maintenance. Select another gear category registry.
          </div>
        )}

        {/* Global Catalog Promo Row */}
        <div className="mt-20 border border-[#39FF14]/30 bg-[#0A0A0A] p-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono select-none">
          <div className="flex items-center space-x-2 text-xs">
            <ShieldCheck className="w-5 h-5 text-[#39FF14]" />
            <span className="text-gray-400 uppercase">OFFLINE MEMBER PRIVILEGE UNLOCKED ON CHECKOUT MODULES</span>
          </div>
          <span className="text-[10px] text-[#39FF14] font-bold uppercase tracking-wider">
            SECURE TRANSACTIONAL SECTOR-9 IN USE
          </span>
        </div>

      </div>
    </div>
  );
}
