/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ViewState } from '../types';

interface FeaturedCategoriesProps {
  setView: (view: ViewState) => void;
  setSelectedCategory: (category: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories') => void;
}

export default function FeaturedCategories({ setView, setSelectedCategory }: FeaturedCategoriesProps) {
  const categories = [
    {
      id: 'over-ear',
      title: 'Over-Ear Audio',
      subtitle: 'Featuring Venom-X ANC',
      image: '/src/assets/images/venom_x_hero_1780569179393.png',
      action: () => {
        // Direct click links to PDP for Venom-X
        setSelectedCategory('over-ear');
        setView('pdp');
      },
      tag: 'OUTBREAK STAR'
    },
    {
      id: 'earbuds',
      title: 'True Wireless Earbuds',
      subtitle: 'Mutagen Graphene Series',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=85',
      action: () => {
        setSelectedCategory('earbuds');
        setView('shop');
      },
      tag: 'ZERO LATENCY'
    },
    {
      id: 'apparel',
      title: 'Apparel & Streetwear',
      subtitle: 'Hazmat Utility Techwear',
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&auto=format&fit=crop&q=85',
      action: () => {
        setSelectedCategory('apparel');
        setView('shop');
      },
      tag: 'WEATHERPROOF'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#000000] border-b border-white/10" id="featured-categories-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase">
              ⚡ COMPONENT MATRIX
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tighter text-white font-display mt-2 uppercase">
              Featured Categories
            </h2>
          </div>
          <span className="font-mono text-xs text-gray-500 mt-2 md:mt-0 uppercase">
            3 SELECTED HARNESS SYSTEMS / OFF-LINE AUTHENTICATED
          </span>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={cat.action}
              className="relative aspect-square hover:cursor-pointer transition-all duration-300 group overflow-hidden border border-white/10 hover:border-[#39FF14] flex flex-col justify-end p-6 md:p-8 bg-[#0A0A0A]"
              id={`cat-card-${cat.id}`}
            >
              {/* Image with subtle hover zoom */}
              <div className="absolute inset-0 bg-[#000000]">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Visual gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-transparent to-transparent opacity-80" />
              </div>

              {/* Glowing Outline & Inset border on Hover (To match Sophisticated Dark m-2 border-green spec) */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#39FF14] transition-all duration-300 pointer-events-none group-hover:shadow-[inset_0_0_15px_rgba(57,255,20,0.15)] m-2" />

              {/* Dynamic Content */}
              <div className="relative z-10 flex flex-col items-start font-mono">
                <span className="text-[10px] text-gray-500 uppercase mb-2">0{idx + 1} / browse</span>
                <span className="bg-[#1A1A1A] group-hover:bg-[#39FF14] group-hover:text-black text-gray-400 font-bold px-2 py-0.5 text-[9px] tracking-widest mb-4 transition-colors duration-200">
                  {cat.tag}
                </span>
                <h3 className="text-xl md:text-2xl font-black text-white font-display tracking-tight group-hover:text-[#39FF14] transition-colors duration-200 uppercase">
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1 uppercase font-light">
                  {cat.subtitle}
                </p>

                {/* Arrow indicator slide in */}
                <div className="mt-4 flex items-center space-x-1 text-xs text-[#39FF14] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>DISCOVER OUTBREAK</span>
                  <span className="text-sm font-bold">→</span>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
