import React, { useState } from 'react';
import { X, ArrowRight, Sparkles, Flame } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const PromoBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const { navigateTo } = useShop();

  if (!isVisible) return null;

  const announcements = [
    'THE DRIP OFF // ARCHIVE 2026',
    'FF.CLO KNOW YOUR STYLE',
    'THE DRIP OFF // EXCLUSIVE STREETWEAR DROP',
    'CASH ON DELIVERY & EXPRESS SHIPPING WORLDWIDE',
    '100% HEAVYWEIGHT COMBED COTTON · LIMITED TO 150 PCS',
  ];

  return (
    <aside
      aria-label="Announcement"
      className="relative z-40 bg-zinc-950 text-zinc-300 border-b border-zinc-800 text-xs py-2 overflow-hidden flex items-center justify-between"
    >
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700 opacity-80" />

      {/* Static Left Badge */}
      <div className="pl-4 pr-3 shrink-0 flex items-center gap-1.5 z-10 hidden sm:flex">
        <span className="w-2 h-2 rounded-full bg-zinc-400 animate-ping" />
        <span className="text-[10px] font-mono-num font-bold uppercase tracking-widest text-zinc-300">
          GLOBAL DROP
        </span>
      </div>

      {/* Animated Marquee Strip */}
      <div className="flex-1 overflow-hidden relative cursor-pointer" onClick={() => navigateTo('shop')}>
        <div className="animate-marquee flex items-center gap-8 text-[11px] font-mono-num uppercase tracking-wider whitespace-nowrap">
          {[...announcements, ...announcements].map((item, i) => (
            <div key={i} className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors">
              <span className="flex items-center gap-1.5">
                {i % 2 === 0 ? (
                  <Sparkles className="w-3 h-3 text-slate-200" />
                ) : (
                  <Flame className="w-3 h-3 text-slate-400" />
                )}
                <span className="font-semibold text-slate-200">{item}</span>
              </span>
              <span className="text-slate-600">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Action & Dismiss */}
      <div className="pr-4 shrink-0 flex items-center gap-3 z-10">
        <button
          onClick={() => navigateTo('shop')}
          className="hidden md:flex items-center gap-1 text-[11px] font-mono-num text-slate-200 hover:text-white font-bold uppercase tracking-wider cursor-pointer"
        >
          <span>SHOP NOW</span>
          <ArrowRight className="w-3 h-3 text-slate-300" />
        </button>

        <button
          onClick={() => setIsVisible(false)}
          aria-label="Dismiss banner"
          className="text-zinc-400 hover:text-white transition-colors p-1 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
