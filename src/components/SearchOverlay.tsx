/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { X, Search, AudioLines, Flame } from 'lucide-react';
import { products } from '../data';
import { Product, ViewState } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  setView: (view: ViewState) => void;
  setSelectedCategory: (category: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories') => void;
  setSelectedProduct: (product: Product) => void;
}

export default function SearchOverlay({
  isOpen,
  onClose,
  setView,
  setSelectedCategory,
  setSelectedProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    } else {
      setQuery('');
      setFiltered([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (query.trim() === '') {
      setFiltered([]);
      return;
    }
    const q = query.toLowerCase();
    const results = products.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    setFiltered(results);
  }, [query]);

  if (!isOpen) return null;

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setSelectedCategory(product.category);
    setView('pdp');
    onClose();
  };

  const handleSuggest = (term: string) => {
    setQuery(term);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 sm:px-6 select-none font-mono" id="search-overlay">
      {/* Dark overlay backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-[#000000]/90 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Search Input Card */}
      <div 
        className="w-full max-w-2xl bg-[#000000] border border-[#39FF14] shadow-[0_0_40px_rgba(57,255,20,0.15)] flex flex-col z-10"
        id="search-panel"
      >
        {/* Input area */}
        <div className="flex items-center p-4 border-b border-[#1A1A1A]">
          <Search className="w-5 h-5 text-[#39FF14] mr-3" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="INPUT PARAMETERS (e.g. VENOM, BUDS, HAZMAT)"
            className="flex-1 bg-transparent border-0 text-white focus:outline-none focus:ring-0 text-sm md:text-base uppercase placeholder-gray-600 font-bold"
            id="search-input-field"
          />
          <button 
            onClick={onClose}
            className="p-1 text-gray-500 hover:text-[#39FF14] transition-colors border border-transparent hover:border-[#39FF14] ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Panel */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div className="space-y-6">
              {/* Quick links suggestions */}
              <div>
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-3">
                  ⚡ INSTANT PRESETS SCANNING
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {['Venom-X', 'Buds', 'Hazmat Techwear', 'Cables'].map((term) => (
                    <button
                      key={term}
                      onClick={() => handleSuggest(term)}
                      className="text-xs bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#39FF14] hover:text-[#39FF14] px-3.5 py-1.5 text-gray-400 transition-all font-bold uppercase"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Starred items preview */}
              <div className="border-t border-[#1A1A1A] pt-4">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest flex items-center mb-3">
                  <Flame className="w-4 h-4 text-[#39FF14] mr-1.5" />
                  <span>STAR DESIGNATION</span>
                </span>
                <div 
                  onClick={() => handleSelectProduct(products[0])}
                  className="bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#39FF14] p-4 flex items-center justify-between cursor-pointer group transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <AudioLines className="w-5 h-5 text-[#39FF14] stroke-1" />
                    <div>
                      <p className="text-xs font-bold text-white uppercase group-hover:text-[#39FF14] transition-colors">
                        TOXIK Venom-X Wireless Headphones
                      </p>
                      <p className="text-[10px] text-gray-500 uppercase">
                        Our flagship active biological sound engine
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-[#39FF14] font-bold">$249.99</span>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-4">
                🔍 SCANNING RESULTS: FOUND {filtered.length} MATRIX MATTERS
              </span>

              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-500 uppercase">
                  No matching parameters found in active databases
                </div>
              ) : (
                <div className="divide-y divide-[#1A1A1A]">
                  {filtered.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSelectProduct(product)}
                      className="py-3.5 flex justify-between items-center hover:bg-[#0A0A0A] px-2 cursor-pointer group transition-colors"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <div className="w-10 h-10 bg-[#0A0A0A] border border-[#1A1A1A] p-0.5 flex-shrink-0">
                          <img
                            src={product.images.lime[0]}
                            alt={product.name}
                            className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-white uppercase group-hover:text-[#39FF14] transition-colors truncate">
                            {product.name}
                          </p>
                          <p className="text-[10px] text-gray-500 uppercase truncate">
                            {product.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#39FF14] whitespace-nowrap ml-4">
                        ${product.price}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
