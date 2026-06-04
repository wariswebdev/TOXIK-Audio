/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ShoppingBag, ChevronLeft, ShieldAlert, Award, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product, color: 'lime' | 'stealth', quantity: number) => void;
  setView: (view: 'home' | 'pdp' | 'about' | 'support' | 'shop') => void;
}

export default function ProductDetail({ product, onAddToCart, setView }: ProductDetailProps) {
  const [selectedColor, setSelectedColor] = useState<'lime' | 'stealth'>('lime');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [addedMessage, setAddedMessage] = useState(false);

  // Reset selected image when color or product changes
  useEffect(() => {
    setSelectedImageIdx(0);
  }, [selectedColor, product]);

  const imagesList = product.images[selectedColor] || product.images['lime'];
  const currentImage = imagesList[selectedImageIdx] || imagesList[0];

  const handleAddToCart = () => {
    onAddToCart(product, selectedColor, 1);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 2500);
  };

  return (
    <div className="bg-[#000000] py-10 md:py-16 select-none font-sans" id="product-detail-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <button
          onClick={() => setView('shop')}
          className="flex items-center space-x-2 text-xs font-mono uppercase text-gray-500 hover:text-[#39FF14] mb-8 transition-colors duration-200 focus:outline-none"
          id="pdp-back-btn"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>BACK TO BROADSHEET CATALOG</span>
        </button>

        {/* 2-Column Product Detail Layout (PDP Section 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left: Media Gallery Column (PDP Section 3 Left) - 7 cols span */}
          <div className="lg:col-span-7 flex flex-col md:flex-row gap-4" id="pdp-gallery-column">
            
            {/* Vertical thumbnails list (Left) */}
            <div className="flex flex-row md:flex-col order-2 md:order-1 gap-3 overflow-x-auto md:overflow-x-visible">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-16 h-16 md:w-20 md:h-20 bg-[#0A0A0A] border flex-shrink-0 p-1 flex items-center justify-center transition-all ${
                    selectedImageIdx === idx
                      ? 'border-[#39FF14]'
                      : 'border-white/10 hover:border-gray-700'
                  }`}
                  id={`thumbnail-btn-${idx}`}
                >
                  <img
                    src={img}
                    alt={`${product.name} gallery image ${idx + 1}`}
                    className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>

            {/* Large Primary Image Viewer (Right) */}
            <div className="flex-1 order-1 md:order-2 bg-[#0A0A0A] border border-white/10 p-2 aspect-square flex items-center justify-center relative overflow-hidden">
              <img
                src={currentImage}
                alt={`${product.name} main zoom`}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
                id="main-pdp-zoom-img"
              />
              {/* Subtle tech specs overlay */}
              <div className="absolute top-4 right-4 bg-black/80 border border-white/10 px-2.5 py-1 font-mono text-[9px] text-[#39FF14] uppercase">
                RESOLUTION: BERYLLIUM_DRV_45MM
              </div>
            </div>

          </div>

          {/* Right: Sticky Purchase Panel (PDP Section 3 Right) - 5 cols span */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8" id="pdp-purchase-panel">
            
            {/* Product ID and Title info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-[#39FF14] animate-pulse rounded-full pointer-events-none" />
                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest leading-none">
                  SEC-DEVICES / OVER_EAR_ENG
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase font-display leading-tight" id="pdp-product-title">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4">
                <span className="font-mono text-2xl font-black text-[#39FF14]" id="pdp-product-price">
                  ${product.price.toFixed(2)}
                </span>
                <span className="bg-[#1A1A1A] text-gray-400 font-mono text-[9px] px-2 py-0.5 uppercase tracking-widest font-bold border border-white/10">
                  FREE DISPATCH TRANSIT
                </span>
              </div>
            </div>

            {/* Product short descriptors */}
            <p className="font-mono text-xs uppercase text-gray-400 leading-relaxed border-b border-white/10 pb-6">
              {product.description}
            </p>

            {/* Color selection - Radial color dots (PDP Section 3 Radial color options) */}
            <div className="space-y-3">
              <span className="font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest block">
                [●] CHASSIS POLARITY COORDS
              </span>
              <div className="flex items-center space-x-4">
                
                {/* Dot 1: Obsidian Black / Radioactive Lime */}
                <button
                  onClick={() => setSelectedColor('lime')}
                  className={`flex items-center space-x-2 bg-[#0A0A0A] border p-2.5 transition-all text-left focus:outline-none ${
                    selectedColor === 'lime'
                      ? 'border-[#39FF14] text-white'
                      : 'border-white/10 text-gray-500 hover:border-gray-800'
                  }`}
                  id="color-select-lime"
                >
                  <span className="w-4 h-4 rounded-full bg-black border border-[#39FF14] flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" />
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold">LIME / OBSIDIAN</span>
                </button>

                {/* Dot 2: Obsidian Black / Stealth Dark */}
                <button
                  onClick={() => setSelectedColor('stealth')}
                  className={`flex items-center space-x-2 bg-[#0A0A0A] border p-2.5 transition-all text-left focus:outline-none ${
                    selectedColor === 'stealth'
                      ? 'border-[#39FF14] text-white'
                      : 'border-white/10 text-gray-500 hover:border-gray-800'
                  }`}
                  id="color-select-stealth"
                >
                  <span className="w-4 h-4 rounded-full bg-zinc-800 border border-transparent flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-black shadow-inner" />
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold">STEALTH GREY</span>
                </button>

              </div>
            </div>

            {/* Add to Cart button (PDP Section 3 Add to Cart full-width) */}
            <div className="space-y-4 pt-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#39FF14] hover:bg-white text-black font-black uppercase tracking-widest py-4.5 px-6 text-xs transition-colors duration-200 flex items-center justify-center space-x-3"
                id="pdp-add-to-cart-btn"
              >
                <ShoppingBag className="w-4 h-4 border-0" />
                <span>ADD TO FLIGHT CONTAINER</span>
              </button>

              {addedMessage && (
                <div className="bg-[#0A0A0A] border border-[#39FF14] text-[#39FF14] font-mono text-[11px] p-3 uppercase text-center flex items-center justify-center space-x-2">
                  <span className="w-2 h-2 bg-[#39FF14] rounded-full animate-ping pointer-events-none"></span>
                  <span>OUTBREAK PARAMETERS LOADED SUCCESSFULLY TO TACTICAL CART CONTAINER</span>
                </div>
              )}
            </div>

            {/* Specs & Included in Box Items (PDP Section 3 spec breakdown) */}
            <div className="border-t border-white/10 pt-6 space-y-4">
              <h3 className="font-mono text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                ⚙️ HARNESS SPECIFICATIONS CODEX
              </h3>
              
              <ul className="space-y-2.5 font-mono text-[11px] text-gray-400 uppercase">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-[#39FF14] mr-2 flex-shrink-0">🚀</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-[#0A0A0A] border border-white/10 p-4 font-mono text-[10px] space-y-2">
                <span className="text-white font-bold block pb-1 border-b border-white/10 uppercase">
                  📦 CONTAINMENT PACKET CONTENTS
                </span>
                {product.specs.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-gray-500">
                    <span className="text-[#39FF14]">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic bottom detail overview */}
        <div className="mt-20 border-t border-white/10 pt-16 grid grid-cols-1 md:grid-cols-2 gap-12 font-mono text-xs">
          <div className="space-y-4 text-gray-400 uppercase leading-relaxed">
            <h3 className="text-white text-md tracking-tight uppercase font-display font-semibold flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-[#39FF14]" />
              <span>THEORETICAL OUTBREAK LEVEL</span>
            </h3>
            <p className="text-xs">
              Unlike consumer lines wrapping delicate components in soft foams, our Venom-X core housing is built of stiff aerospace lattice webbing, minimizing secondary distortion to zero even under 100dB pressure spikes.
            </p>
          </div>
          
          <div className="bg-[#0A0A0A] border border-white/10 p-6 space-y-4">
            <p className="text-[#39FF14] font-bold flex items-center">
              <Award className="w-4 h-4 mr-2" />
              AUTHENTIC OUTBREAK INTEGRATION
            </p>
            <p className="text-[11px] text-gray-500 uppercase leading-relaxed">
              TOXIK Audio guarantees non-custodial custom equalization on local drivers. Connect to firmware dashboards anytime via radioactive braided cords to flash audio ranges.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
