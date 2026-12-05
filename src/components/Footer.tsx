import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useShop();
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState('USD ($)');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setEmailInput('');
    }, 2000);
  };

  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Split: Brand Manifesto & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-zinc-900">
          <div className="lg:col-span-6 space-y-4">
            <span className="font-display text-2xl font-black text-white tracking-widest uppercase block">
              THE DRIP OFF
            </span>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-md font-mono-num leading-relaxed">
              Monochrome high-fashion architecture. Engineered through extreme garment density, 
              monolithic silhouettes, and severe tailoring. Designed between Tokyo and Milan.
            </p>
            <div className="pt-2 text-[11px] font-mono-num text-zinc-600 uppercase tracking-widest space-x-3">
              <span>DROP ARCHIVE: 2026</span>
              <span>·</span>
              <span>LIMITED EDITIONS ONLY</span>
            </div>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs uppercase font-mono-num tracking-widest text-white block">
              PRIVATE REGISTRY // EARLY DROP ACCESS
            </span>
            <p className="text-xs text-zinc-400 font-mono-num">
              Receive encrypted drop passwords 2 hours prior to public release. No mass marketing.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="YOUR EMAIL ADDRESS"
                className="flex-1 bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer shrink-0"
              >
                {isSubscribed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>ENROLLED</span>
                  </>
                ) : (
                  <>
                    <span>JOIN</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
            {isSubscribed && (
              <p className="text-[11px] font-mono-num text-emerald-400">
                ✓ Access confirmed. You have been added to the VIP Noir invitation registry.
              </p>
            )}
          </div>
        </div>

        {/* 4-Column Directory Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-mono-num uppercase tracking-wider">
          {/* Col 1 */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-widest">CATALOG</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-white transition-colors cursor-pointer">
                  Shop All Pieces
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('category', { categorySlug: 'oversized-t-shirts' })} className="hover:text-white transition-colors cursor-pointer">
                  Oversized T-shirts
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('category', { categorySlug: 'regular-t-shirts' })} className="hover:text-white transition-colors cursor-pointer">
                  Regular T-shirts
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('category', { categorySlug: 'shirts' })} className="hover:text-white transition-colors cursor-pointer">
                  Shirts & Overshirts
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('category', { categorySlug: 'baggy-pants' })} className="hover:text-white transition-colors cursor-pointer">
                  Baggy Pants & Cargos
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('category', { categorySlug: 'jackets' })} className="hover:text-white transition-colors cursor-pointer">
                  Jackets & Outerwear
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2 */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-widest">CLIENT SERVICES</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors cursor-pointer">
                  VIP Concierge
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('orders')} className="hover:text-white transition-colors cursor-pointer">
                  Track Consignment
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('account')} className="hover:text-white transition-colors cursor-pointer">
                  Member Profile
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('wishlist')} className="hover:text-white transition-colors cursor-pointer">
                  Saved Archive
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-widest">HOUSE</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  Brand Manifesto
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors cursor-pointer">
                  Heavyweight Craft
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Tokyo & NY Showrooms
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Press Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-4">
            <h4 className="text-white font-bold tracking-widest">LEGAL & ETHICS</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li>
                <button onClick={() => navigateTo('privacy')} className="hover:text-white transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors cursor-pointer">
                  Drop Anti-Bot Policy
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('terms')} className="hover:text-white transition-colors cursor-pointer">
                  Authenticity Certificate
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Currency & Copyright */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-num text-zinc-600">
          <div className="flex items-center gap-4">
            <span>REGION / CURRENCY:</span>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="bg-zinc-950 text-zinc-300 border border-zinc-800 px-2 py-1 text-xs focus:outline-hidden"
            >
              <option value="USD ($)">USD ($) — UNITED STATES</option>
              <option value="EUR (€)">EUR (€) — EUROPEAN UNION</option>
              <option value="GBP (£)">GBP (£) — UNITED KINGDOM</option>
              <option value="JPY (¥)">JPY (¥) — JAPAN</option>
            </select>
          </div>

          <div className="text-center sm:text-right">
            © 2026 THE DRIP OFF CLOTHING CORP. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};
