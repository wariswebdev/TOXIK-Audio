/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, User, ShoppingCart, ChevronDown, Menu, X, Skull } from 'lucide-react';
import { ViewState } from '../types';

interface HeaderProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  onSearchOpen: () => void;
  onCartToggle: () => void;
  onAccountOpen: () => void;
  setSelectedCategory: (category: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories') => void;
  cartCount: number;
}

export default function Header({
  currentView,
  setView,
  onSearchOpen,
  onCartToggle,
  onAccountOpen,
  setSelectedCategory,
  cartCount,
}: HeaderProps) {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleShopLink = (category: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories') => {
    setSelectedCategory(category);
    setShopOpen(false);
    setMobileMenuOpen(false);
    setView('shop');
  };

  const navToView = (view: ViewState) => {
    setView(view);
    setMobileMenuOpen(false);
    setShopOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#000000] border-b border-[#39FF14] h-16 md:h-20 flex items-center select-none font-display">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <div 
          onClick={() => navToView('home')} 
          className="flex items-center space-x-2 cursor-pointer group"
          id="brand-logo-container"
        >
          <Skull className="w-6 h-6 md:w-7 md:h-7 text-[#39FF14] transition-transform duration-300 group-hover:rotate-12" />
          <span className="text-xl md:text-2xl font-black tracking-widest text-[#FFFFFF] group-hover:text-[#39FF14] transition-colors duration-200">
            TOXIK<span className="text-[#39FF14]">.</span>
          </span>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wider">
          <div className="relative">
            <button
              onMouseEnter={() => setShopOpen(true)}
              onClick={() => setShopOpen(!shopOpen)}
              className={`flex items-center space-x-1 uppercase transition-colors duration-200 focus:outline-none ${
                currentView === 'shop' ? 'text-[#39FF14]' : 'text-gray-400 hover:text-[#39FF14]'
              }`}
              id="nav-shop-btn"
            >
              <span>Shop</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${shopOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Shop Dropdown Menus */}
            {shopOpen && (
              <div
                onMouseLeave={() => setShopOpen(false)}
                className="absolute left-0 mt-2 w-56 bg-[#000000] border border-[#39FF14] shadow-[0_4px_20px_rgba(57,255,20,0.15)] flex flex-col z-50 text-xs font-mono"
                id="shop-dropdown"
              >
                <button
                  onClick={() => handleShopLink('all')}
                  className="w-full text-left px-4 py-3 hover:bg-[#1A1A1A] hover:text-[#39FF14] transition-colors duration-150 uppercase text-gray-400 border-b border-white/10"
                >
                  ⚡ All Products
                </button>
                <button
                  onClick={() => handleShopLink('over-ear')}
                  className="w-full text-left px-4 py-3 hover:bg-[#1A1A1A] hover:text-[#39FF14] transition-colors duration-150 uppercase text-gray-400 border-b border-white/10"
                >
                  🎧 Over-Ear (Venom-X)
                </button>
                <button
                  onClick={() => handleShopLink('earbuds')}
                  className="w-full text-left px-4 py-3 hover:bg-[#1A1A1A] hover:text-[#39FF14] transition-colors duration-150 uppercase text-gray-400 border-b border-white/10"
                >
                  🔋 True Wireless Earbuds
                </button>
                <button
                  onClick={() => handleShopLink('apparel')}
                  className="w-full text-left px-4 py-3 hover:bg-[#1A1A1A] hover:text-[#39FF14] transition-colors duration-150 uppercase text-gray-400 border-b border-white/10"
                >
                  💀 Apparel & Streetwear
                </button>
                <button
                  onClick={() => handleShopLink('accessories')}
                  className="w-full text-left px-4 py-3 hover:bg-[#1A1A1A] hover:text-[#39FF14] transition-colors duration-150 uppercase text-gray-400"
                >
                  🧪 Cables & Gear
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => navToView('about')}
            className={`uppercase transition-colors duration-200 ${
              currentView === 'about' ? 'text-[#39FF14]' : 'text-gray-400 hover:text-[#39FF14]'
            }`}
            id="nav-about-btn"
          >
            About Us
          </button>

          <button
            onClick={() => navToView('support')}
            className={`uppercase transition-colors duration-200 ${
              currentView === 'support' ? 'text-[#39FF14]' : 'text-gray-400 hover:text-[#39FF14]'
            }`}
            id="nav-support-btn"
          >
            Support
          </button>
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center space-x-4 md:space-x-6">
          <button
            onClick={onSearchOpen}
            className="p-1 text-gray-400 hover:text-[#39FF14] transition-colors duration-200 focus:outline-none"
            aria-label="Search"
            id="global-search-btn"
          >
            <Search className="w-5 h-5 md:w-6 h-6" />
          </button>

          <button
            onClick={onAccountOpen}
            className="p-1 text-gray-400 hover:text-[#39FF14] transition-colors duration-200 focus:outline-none"
            aria-label="Account"
            id="global-account-btn"
          >
            <User className="w-5 h-5 md:w-6 h-6" />
          </button>

          <button
            onClick={onCartToggle}
            className="p-1 text-gray-400 hover:text-[#39FF14] transition-colors duration-200 focus:outline-none relative group"
            aria-label="Shopping Cart"
            id="global-cart-btn"
          >
            <ShoppingCart className="w-5 h-5 md:w-6 hover:scale-115 transition-transform duration-100" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#39FF14] text-[#000000] font-sans text-[10px] md:text-xs font-black min-w-[18px] h-[18px] md:min-w-[20px] md:h-[20px] rounded-full flex items-center justify-center px-1 border border-black animate-pulse-glow">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1 text-gray-400 hover:text-[#39FF14] transition-colors duration-200 focus:outline-none"
            id="mobile-menu-burger-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          className="absolute top-16 left-0 w-full bg-[#000000] border-b border-[#39FF14] flex flex-col px-6 py-6 space-y-5 md:hidden font-mono text-sm z-40 transition-all duration-300"
          id="mobile-navigation-drawer"
        >
          <div className="border-b border-white/10 pb-3">
            <div className="text-gray-500 text-xs uppercase mb-2">⚡ Sound categories</div>
            <div className="grid grid-cols-2 gap-3 mt-1">
              <button
                onClick={() => handleShopLink('all')}
                className="text-left py-2 px-3 bg-black border border-white/10 text-gray-300 hover:border-[#39FF14] hover:text-[#39FF14]"
              >
                All Products
              </button>
              <button
                onClick={() => handleShopLink('over-ear')}
                className="text-left py-2 px-3 bg-black border border-white/10 text-gray-300 hover:border-[#39FF14] hover:text-[#39FF14]"
              >
                Over-Ear (Venom-X)
              </button>
              <button
                onClick={() => handleShopLink('earbuds')}
                className="text-left py-2 px-3 bg-black border border-white/10 text-gray-300 hover:border-[#39FF14] hover:text-[#39FF14]"
              >
                TWS Earbuds
              </button>
              <button
                onClick={() => handleShopLink('apparel')}
                className="text-left py-2 px-3 bg-black border border-white/10 text-gray-300 hover:border-[#39FF14] hover:text-[#39FF14]"
              >
                Apparel
              </button>
            </div>
          </div>

          <button
            onClick={() => navToView('about')}
            className={`text-left uppercase py-1 border-b border-white/10 ${
              currentView === 'about' ? 'text-[#39FF14]' : 'text-gray-300 hover:text-[#39FF14]'
            }`}
          >
            About/Manifesto
          </button>

          <button
            onClick={() => navToView('support')}
            className={`text-left uppercase py-1 border-b border-white/10 ${
              currentView === 'support' ? 'text-[#39FF14]' : 'text-gray-300 hover:text-[#39FF14]'
            }`}
          >
            Support & FAQs
          </button>
        </div>
      )}
    </header>
  );
}
