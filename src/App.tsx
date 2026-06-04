/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Volume2, Shield, Battery, Flame, Instagram, ArrowRight, Eye, Sparkles, Send, ShieldAlert, BadgeCheck } from 'lucide-react';
import Header from './components/Header';
import FeaturedCategories from './components/FeaturedCategories';
import CartDrawer from './components/CartDrawer';
import SearchOverlay from './components/SearchOverlay';
import AccountDrawer from './components/AccountDrawer';
import AboutView from './components/AboutView';
import SupportView from './components/SupportView';
import ProductDetail from './components/ProductDetail';
import ProductCatalog from './components/ProductCatalog';
import { products, socialPosts } from './data';
import { Product, CartItem, ViewState } from './types';

export default function App() {
  // Navigation & Routing State
  const [currentView, setView] = useState<ViewState>('home');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories'>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product>(products[0]); // Default to Venom-X

  // Overlay Drawers
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  // Cart Containment State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Newsletter State
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Sync scroll behavior to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentView]);

  // Cart operations
  const handleAddToCart = (product: Product, color: 'lime' | 'stealth', quantity: number) => {
    setCartItems(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.selectedColor === color);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedColor: color, quantity }];
      }
    });
    // Auto open cart drawer
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, color: 'lime' | 'stealth', delta: number) => {
    setCartItems(prev => {
      return prev.map(item => {
        if (item.product.id === productId && item.selectedColor === color) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      });
    });
  };

  const handleRemoveItem = (productId: string, color: 'lime' | 'stealth') => {
    setCartItems(prev => prev.filter(item => !(item.product.id === productId && item.selectedColor === color)));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() === '') return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  const handleQuickNav = (view: ViewState, cat?: 'all' | 'over-ear' | 'earbuds' | 'apparel' | 'accessories') => {
    if (cat) setSelectedCategory(cat);
    setView(view);
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#000000] text-gray-300 flex flex-col justify-between selection:bg-[#39FF14] selection:text-black">
      
      {/* 1. Global Navigation Bar (Header) */}
      <Header
        currentView={currentView}
        setView={setView}
        onSearchOpen={() => setSearchOpen(true)}
        onCartToggle={() => setCartOpen(true)}
        onAccountOpen={() => setAccountOpen(true)}
        setSelectedCategory={setSelectedCategory}
        cartCount={cartCount}
      />

      {/* Main View Router */}
      <main className="flex-grow">
        
        {/* VIEW A: Homepage Scrolling Sequence */}
        {currentView === 'home' && (
          <div id="homepage-scrolling-view">
            
            {/* Section A: The Hero Banner (Above the Fold) */}
            <section className="relative min-h-[calc(100vh-5rem)] flex items-center bg-black border-b border-white/10 py-12 md:py-20 select-none overflow-hidden" id="hero-banner-section">
              {/* Abstract decorative layout lines */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.01)_1px,transparent_1px)] bg-[size:30px_30px] opacity-70 pointer-events-none" />
              
              <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center relative z-10">
                
                {/* Free design layout Left Side text info */}
                <div className="lg:col-span-6 space-y-6 md:space-y-8 flex flex-col items-start text-left">
                  <div className="flex items-center space-x-2 bg-black border border-white/10 px-3 py-1 font-mono text-xs text-[#39FF14] uppercase tracking-widest animate-pulse-glow">
                    <Sparkles className="w-3.5 h-3.5 mr-1" />
                    <span>OUTBREAK NO_01 RELEASE</span>
                  </div>

                  <div className="space-y-3">
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white leading-none tracking-tighter uppercase font-display" id="hero-headline">
                      DEAFEN THE <br />
                      <span className="text-[#39FF14] drop-shadow-[0_0_15px_rgba(57,255,20,0.3)]">SILENCE.</span>
                    </h1>
                    <p className="text-sm md:text-lg text-gray-400 font-sans max-w-md uppercase font-light tracking-wide leading-relaxed" id="hero-subhead">
                      Premium wireless sound. Untamed bass. The new TOXIK Venom-X.
                    </p>
                  </div>

                  {/* Sharp rectangular solid CTA button */}
                  <button
                    onClick={() => {
                      setSelectedProduct(products[0]);
                      setView('pdp');
                    }}
                    className="bg-[#39FF14] hover:bg-white text-black font-black uppercase tracking-widest py-4 px-10 self-start text-xs md:text-sm transition-all duration-200 flex items-center space-x-2"
                    id="hero-cta-btn"
                  >
                    <span>SHOP VENOM-X</span>
                    <ArrowRight className="w-4 h-4 text-black font-bold" />
                  </button>

                  {/* Tiny metadata system tracker */}
                  <div className="font-mono text-[9px] text-gray-600 uppercase flex items-center space-x-1 pt-4">
                    <span>O-X COMPLIANT SPECIFICATION DETECTED</span>
                    <span className="text-gray-500">•</span>
                    <span>CYBER LOG S-9 ACTIVE</span>
                  </div>
                </div>

                {/* Right Visual Side - Model Wearing Venom-X with L-shaped borders to match the theme */}
                <div className="lg:col-span-6 relative bg-[#111] overflow-hidden aspect-square border border-white/10" id="hero-image-container">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#000000] via-transparent to-[#39FF14]/20 pointer-events-none" />
                  
                  <div className="flex h-full items-center justify-center p-6 sm:p-10 md:p-12">
                    <div className="w-full h-full border border-[#39FF14]/30 relative flex items-center justify-center overflow-hidden">
                      {/* HUGE BG TEXT OF TOXIK */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
                        <div className="text-[#39FF14] text-[60px] sm:text-[90px] md:text-[100px] font-black opacity-[0.06] tracking-tighter leading-none uppercase">VENOM-X</div>
                      </div>

                      {/* Clean square framed product lifestyle photography layered elegantly */}
                      <div className="w-3/4 h-3/4 bg-[#050505] border border-white/10 p-1 md:p-2 relative z-10 group overflow-hidden">
                        <img
                          src="/src/assets/images/venom_x_hero_1780569179393.png"
                          alt="Model posing in TOXIK Venom-X wireless headphones"
                          className="w-full h-full object-cover grayscale brightness-90 md:grayscale-0 contrast-110 transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                          id="hero-model-img"
                        />
                        {/* Visual status label */}
                        <div className="absolute bottom-2 left-2 bg-black/90 border border-white/10 font-mono text-[8px] text-[#39FF14] px-2 py-0.5 uppercase tracking-widest">
                          [OUTBREAK COMPLIANT v0.1]
                        </div>
                      </div>

                      {/* Sophisticated L-shaped green corner indicators */}
                      <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-[#39FF14]" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-[#39FF14]" />
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* Section B: Value Propositions / Feature Grid */}
            <section className="py-16 md:py-24 bg-black border-b border-white/10 select-none" id="value-proposition-section">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Features Section Subhead info */}
                <div className="text-center mb-16 space-y-2">
                  <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase">
                    ⚡ HAZARD SPECIFICATION MATRIX
                  </span>
                  <h2 className="text-2xl md:text-4xl font-black text-white uppercase font-display tracking-tight">
                    ACOUSTICS FOR THE ANARCHISTS
                  </h2>
                </div>

                {/* 3 Columns Row Layout (Grid representation of propositions Section B) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12" id="props-grid-container">
                  
                  {/* Column 1: Bio-Hazard ANC */}
                  <div className="bg-black border border-white/10 p-6 md:p-8 flex flex-col items-start hover:border-[#39FF14]/40 transition-colors duration-300 space-y-4" id="prop-col-1">
                    <div className="p-3 bg-[#0A0A0A] border border-white/10 text-[#39FF14]">
                      <Volume2 className="w-6 h-6 animate-pulse" />
                    </div>
                    <div className="space-y-2 text-left">
                      <h3 className="font-display font-black text-white text-lg md:text-xl uppercase tracking-tight">
                        Bio-Hazard ANC
                      </h3>
                      <p className="font-mono text-xs text-gray-500 uppercase leading-relaxed font-light">
                        Blocks up to 40dB of ambient city drone. Let nothing breach your dynamic signal chamber.
                      </p>
                    </div>
                  </div>

                  {/* Column 2: 60-Hour Battery */}
                  <div className="bg-black border border-white/10 p-6 md:p-8 flex flex-col items-start hover:border-[#39FF14]/40 transition-colors duration-300 space-y-4" id="prop-col-2">
                    <div className="p-3 bg-[#0A0A0A] border border-white/10 text-[#39FF14]">
                      <Battery className="w-6 h-6" />
                    </div>
                    <div className="space-y-2 text-left">
                      <h3 className="font-display font-black text-white text-lg md:text-xl uppercase tracking-tight">
                        60-Hour Battery
                      </h3>
                      <p className="font-mono text-xs text-gray-500 uppercase leading-relaxed font-light">
                        Fast-charge via braided neon USB-C for week-long power. Fuel the Sound Outbreak endlessly.
                      </p>
                    </div>
                  </div>

                  {/* Column 3: Liquid-Cooling Gel */}
                  <div className="bg-black border border-white/10 p-6 md:p-8 flex flex-col items-start hover:border-[#39FF14]/40 transition-colors duration-300 space-y-4" id="prop-col-3">
                    <div className="p-3 bg-[#0A0A0A] border border-white/10 text-[#39FF14]">
                      <Shield className="w-6 h-6 text-[#39FF14]" />
                    </div>
                    <div className="space-y-2 text-left">
                      <h3 className="font-display font-black text-white text-lg md:text-xl uppercase tracking-tight">
                        Liquid-Cooling Gel
                      </h3>
                      <p className="font-mono text-xs text-gray-500 uppercase leading-relaxed font-light">
                        Cryo-infused ear cushions for zero heat buildup. Perfect for nocturnal continuous sub sessions.
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Section C: Featured Categories (Product Cards Grid) */}
            <FeaturedCategories 
              setView={setView} 
              setSelectedCategory={setSelectedCategory} 
            />

            {/* Section D: Social Proof & Community */}
            <section className="py-16 md:py-24 bg-[#000000] select-none" id="social-community-section">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Community Row Header */}
                <div className="text-center md:text-left mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase block">
                      ⚡ DIGITAL INFECTION GRAPH
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black text-white font-display uppercase tracking-tight mt-2" id="social-headline">
                      Spotted in the Wild
                    </h2>
                  </div>
                  <p className="font-mono text-xs text-gray-500 uppercase tracking-widest mt-1">
                    Tag <span className="text-[#39FF14]">#TOXIKAudio</span> to get featured on coordinates maps.
                  </p>
                </div>

                {/* Social Posts Grid Layout (Section D Carousel simulation) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="social-grid-containers">
                  {socialPosts.map((post) => (
                    <div 
                      key={post.id}
                      className="group relative bg-[#0A0A0A] border border-[#1A1A1A] hover:border-zinc-700 overflow-hidden flex flex-col justify-end p-4 aspect-[3/4]"
                      id={`social-card-${post.id}`}
                    >
                      {/* Post Image with subtle greyscale change */}
                      <div className="absolute inset-0 bg-black">
                        <img
                          src={post.imageUrl}
                          alt={`Creator ${post.username} wearing gear`}
                          className="w-full h-full object-cover opacity-50 group-hover:opacity-75 transition-opacity duration-300 grayscale"
                          referrerPolicy="no-referrer"
                        />
                        {/* Gradient tint */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/30 to-transparent opacity-90" />
                      </div>

                      {/* Post detail hover card content */}
                      <div className="relative z-10 space-y-3 font-mono text-[11px]">
                        <div className="flex items-center justify-between text-[#39FF14]">
                          <span className="font-bold uppercase tracking-tight">@{post.username}</span>
                          <Instagram className="w-4 h-4" />
                        </div>
                        <p className="text-gray-400 text-[10px] leading-relaxed uppercase font-light line-clamp-3">
                          {post.caption}
                        </p>
                        <div className="flex items-center text-gray-500 pt-1 border-t border-zinc-900 justify-between text-[9px]">
                          <span>SEC-SIGNATURE CONFIRMED</span>
                          <span>♥ {post.likes} LIKES</span>
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            </section>

          </div>
        )}

        {/* VIEW B: Dedicated PDP Page */}
        {currentView === 'pdp' && (
          <ProductDetail
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            setView={setView}
          />
        )}

        {/* VIEW C: Full Shop Broadsheets Catalog */}
        {currentView === 'shop' && (
          <ProductCatalog
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectProduct={setSelectedProduct}
            setView={setView}
          />
        )}

        {/* VIEW D: Brand Rebellion About Manifesto */}
        {currentView === 'about' && <AboutView />}

        {/* VIEW E: Help desk FAQs & firmware flashing */}
        {currentView === 'support' && <SupportView />}

      </main>

      {/* 4. Global Footer (Required Column layouts and newsletter) */}
      <footer className="bg-black border-t border-white/10 text-gray-400 select-none font-sans" id="global-footer">
        
        {/* Core footer directory grid - 4 columns */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
          
          {/* Column 1: Newsletter box Signup (Join the Outbreak) */}
          <div className="md:col-span-4 space-y-5 flex flex-col items-start text-left" id="footer-col-newsletter">
            <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase block">
              ⚡ DAILY BIOLOGICAL FEED
            </span>
            <h3 className="text-lg font-black text-white uppercase font-display tracking-tight leading-none">
              Join the Outbreak
            </h3>
            <p className="font-mono text-xs text-gray-500 uppercase leading-relaxed font-light">
              Inject your direct comms coordinates into active registries. Secure digital vouchers & firmware presets notifications.
            </p>

            {/* Newsletter form with flat sharp corner rectangle boxes */}
            <form onSubmit={handleNewsletterSubmit} className="w-full space-y-3 font-mono text-xs">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="COMMS ENVELOPE (EMAIL)"
                  className="flex-1 bg-black border border-zinc-800 text-white px-3.5 py-3 text-xs uppercase focus:outline-none focus:border-[#39FF14] placeholder-zinc-800 font-bold"
                  id="newsletter-email-input"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#39FF14] text-black px-4 hover:bg-white hover:text-black transition-colors duration-150 focus:outline-none"
                  aria-label="Subscribe"
                  id="newsletter-subscribe-btn"
                >
                  <Send className="w-4 h-4 text-black font-bold border-0" />
                </button>
              </div>

              {subscribed && (
                <div className="bg-black border border-[#39FF14] p-3 text-[10px] text-[#39FF14] flex items-center space-x-1.5 uppercase font-bold text-center">
                  <BadgeCheck className="w-4 h-4 flex-shrink-0 animate-bounce" />
                  <span>SECTOR AUTH CODE SIGNED. REGISTRATION REGISTERED.</span>
                </div>
              )}
            </form>
          </div>

          {/* Column 2: Shop links (Headphones, earbuds, accs, codes) */}
          <div className="md:col-span-2 space-y-4 text-left" id="footer-col-shop">
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
              [ SHOP REGISTER ]
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase">
              <li>
                <button 
                  onClick={() => handleQuickNav('shop', 'over-ear')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  🎧 Headphones
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickNav('shop', 'earbuds')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  🔋 TWS Earbuds
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickNav('shop', 'apparel')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  💀 Street Apparel
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickNav('shop', 'accessories')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  🧪 Access Cabs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Help links (warranty, track support, contacts) */}
          <div className="md:col-span-3 space-y-4 text-left" id="footer-col-help">
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
              [ EMERGENCY HELP ]
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase">
              <li>
                <button 
                  onClick={() => handleQuickNav('support')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  📖 DATABASE FAQS
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickNav('support')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  📂 DOWN CODEX MANUALS
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    handleQuickNav('support');
                    alert('NFC trace card instructions sent to active Operator terminals.');
                  }}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  💳 WAR DESTRUCT WARRANTY
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleQuickNav('support')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  🔧 CONTACT CARE AGENTS
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Company links (manifesto, jobs, story) */}
          <div className="md:col-span-3 space-y-4 text-left" id="footer-col-company">
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
              [ INTEL SYSTEMS ]
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase">
              <li>
                <button 
                  onClick={() => handleQuickNav('about')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  ⚡ REBEL MANIFESTO
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Access credentials check: Operator Rank to reach LEVEL 4 required to browse active careers.')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  💀 CAREER POSTS
                </button>
              </li>
              <li>
                <button 
                  onClick={() => alert('Lattice engineering is strictly non-toxic biodome compliant.')}
                  className="hover:text-[#39FF14] transition-colors focus:outline-none text-left block"
                >
                  🔋 ECO_LATTICE BIO-SURE
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Traditional bottom bar copyright */}
        <div className="bg-[#000000] border-t border-white/10 py-8 text-center" id="footer-bottom-bar">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-gray-600">
            <p className="uppercase font-bold text-center">
              TOXIK Audio Outbreak Systems © 2026. All active sectors recorded.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center uppercase">
              <span className="hover:text-white hover:cursor-pointer transition-colors" onClick={() => alert('SECURE CODES: PRIVACY PARAMETERS SECURED')}>PRIVACY CODEX</span>
              <span className="hover:text-white hover:cursor-pointer transition-colors" onClick={() => alert('SECURE CODES: DEPLOYMENT STIPULATIONS')}>TERMS OF OUTBREAK STIPULATIONS</span>
            </div>
          </div>
        </div>

      </footer>

      {/* Shopping Cart Drawer Sidebar */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Global Search Overlay */}
      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        setView={setView}
        setSelectedCategory={setSelectedCategory}
        setSelectedProduct={setSelectedProduct}
      />

      {/* Operator Signature Account Drawer */}
      <AccountDrawer
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
      />

    </div>
  );
}
