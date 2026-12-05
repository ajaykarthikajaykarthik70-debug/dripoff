import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, User as UserIcon, Menu, X, ArrowUpRight } from 'lucide-react';
import { useShop, PageName } from '../context/ShopContext';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    cartTotalCount,
    wishlist,
    user,
    currency,
    toggleCurrency,
    setIsCartDrawerOpen,
    setIsSearchOpen,
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageName, params?: { categorySlug?: string }) => {
    navigateTo(page, params);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-black/95 backdrop-blur-md border-b border-zinc-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left Side: Exact Logo THE DRIP.OFF matching user screenshot */}
        <button
          onClick={() => handleNav('home')}
          className="text-left group cursor-pointer shrink-0 flex items-center gap-2"
        >
          <span className="font-brutal text-2xl sm:text-3xl md:text-4xl font-black tracking-normal uppercase block transition-all group-hover:scale-[1.02] text-silver-metallic drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
            THE DRIP OFF
          </span>
        </button>

        {/* Center / Desktop Links in Luxury Sans with Silver Hover */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-luxury uppercase tracking-[0.22em] font-semibold text-slate-300">
          <button
            onClick={() => handleNav('shop')}
            className={`hover:text-white transition-all duration-200 cursor-pointer py-1 relative ${
              currentPage === 'shop' ? 'text-white border-b-2 border-slate-200' : 'hover:border-b-2 hover:border-slate-500'
            }`}
          >
            Collections
          </button>
          <button
            onClick={() => handleNav('category', { categorySlug: 'oversized-t-shirts' })}
            className={`hover:text-white transition-all duration-200 cursor-pointer py-1 relative ${
              currentPage === 'category' ? 'text-white border-b-2 border-slate-200' : 'hover:border-b-2 hover:border-slate-500'
            }`}
          >
            T-Shirts
          </button>
          <button
            onClick={() => handleNav('category', { categorySlug: 'jackets' })}
            className={`hover:text-white transition-all duration-200 cursor-pointer py-1 relative ${
              currentPage === 'category' ? 'text-white border-b-2 border-slate-200' : 'hover:border-b-2 hover:border-slate-500'
            }`}
          >
            Outerwear
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`hover:text-white transition-all duration-200 cursor-pointer py-1 relative ${
              currentPage === 'about' ? 'text-white border-b-2 border-slate-200' : 'hover:border-b-2 hover:border-slate-500'
            }`}
          >
            Manifesto
          </button>
        </nav>

        {/* Right Side: Exact bordered icons with Brushed Metallic Silver Accents */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 z-10">
          {/* 1. Settings / Currency toggle [ ⚙ / ₹ / $ ] */}
          <button
            onClick={toggleCurrency}
            aria-label="Toggle currency"
            title={`Active Currency: ${currency} (Click to toggle USD / INR)`}
            className="w-9 h-9 sm:w-10 sm:h-10 border border-slate-700/90 hover:border-slate-300 bg-zinc-950/90 text-slate-200 hover:text-white flex items-center justify-center cursor-pointer transition-all shadow-xs hover:shadow-slate-400/20"
          >
            <span className="font-mono-num font-bold text-xs text-silver-glow">
              {currency === 'INR' ? '₹' : '$'}
            </span>
          </button>

          {/* 2. User Account [ 👤 ] */}
          <button
            onClick={() => handleNav(user ? 'account' : 'login')}
            aria-label="User Account"
            title="User Account"
            className="w-9 h-9 sm:w-10 sm:h-10 border border-slate-700/90 hover:border-slate-300 bg-zinc-950/90 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-all shadow-xs hover:shadow-slate-400/20"
          >
            <UserIcon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
          </button>

          {/* 3. Shopping Bag [ 🛍️ ] */}
          <button
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label="Shopping bag"
            title="View Shopping Bag"
            className="relative w-9 h-9 sm:w-10 sm:h-10 border border-slate-700/90 hover:border-slate-300 bg-zinc-950/90 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-all shadow-xs hover:shadow-slate-400/20"
          >
            <ShoppingBag className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            {cartTotalCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-none bg-white text-black text-[9px] font-mono-num font-extrabold flex items-center justify-center shadow-md">
                {cartTotalCount}
              </span>
            )}
          </button>

          {/* 4. Hamburger Menu [ ☰ ] */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation drawer"
            title="Menu"
            className="w-9 h-9 sm:w-10 sm:h-10 border border-slate-700/90 hover:border-slate-300 bg-zinc-950/90 text-slate-300 hover:text-white flex items-center justify-center cursor-pointer transition-all shadow-xs hover:shadow-slate-400/20"
          >
            {mobileMenuOpen ? (
              <X className="w-4.5 h-4.5 text-white" />
            ) : (
              <div className="w-4 h-3 flex flex-col justify-between">
                <span className="w-full h-0.5 bg-slate-300 block" />
                <span className="w-full h-0.5 bg-slate-300 block" />
                <span className="w-full h-0.5 bg-slate-300 block" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Slide-out Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-y-0 left-0 top-16 sm:top-20 w-full sm:max-w-sm bg-black/98 z-50 border-r border-zinc-800 px-6 py-8 flex flex-col justify-between overflow-y-auto shadow-2xl backdrop-blur-xl">
          <div className="space-y-6">
            <div className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-500 pb-2 border-b border-zinc-900">
              NAVIGATION
            </div>
            <div className="flex flex-col space-y-4 text-lg font-display uppercase tracking-widest text-zinc-200">
              <button
                onClick={() => handleNav('home')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>01 // HOME</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button
                onClick={() => handleNav('shop')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>02 // SHOP ALL</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button
                onClick={() => handleNav('category', { categorySlug: 'oversized-t-shirts' })}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>03 // CATEGORIES</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button
                onClick={() => handleNav('cart')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>04 // SHOPPING CART</span>
                <span className="text-xs font-mono-num text-zinc-500">({cartTotalCount})</span>
              </button>
              <button
                onClick={() => handleNav('wishlist')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>05 // WISHLIST</span>
                <span className="text-xs font-mono-num text-zinc-500">({wishlist.length})</span>
              </button>
              <button
                onClick={() => handleNav(user ? 'account' : 'login')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>06 // {user ? 'MY ACCOUNT' : 'CLIENT LOGIN'}</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button
                onClick={() => handleNav('orders')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>07 // ORDER TRACKING</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button
                onClick={() => handleNav('about')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>08 // BRAND STORY</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button
                onClick={() => handleNav('contact')}
                className="text-left hover:text-white py-1 flex items-center justify-between"
              >
                <span>09 // CONCIERGE & SHOWROOMS</span>
                <ArrowUpRight className="w-4 h-4 text-zinc-600" />
              </button>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-900 mt-6">
            <div className="flex items-center justify-between text-xs text-zinc-500 font-mono-num">
              <span>EDITION: DROP 07 ARCHIVE</span>
              <span>CURRENCY: USD ($)</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
