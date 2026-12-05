import React from 'react';
import { ArrowLeft, Scale } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const TermsPage: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <button
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-1.5 text-xs font-mono-num text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN HOME</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-mono-num text-zinc-500 uppercase">
            <Scale className="w-4 h-4 text-zinc-400" />
            <span>CONSIGNMENT TERMS OF SALE</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            TERMS & CONDITIONS
          </h1>
          <p className="text-xs font-mono-num text-zinc-400">
            HOUSE RULES & LIMITED RUN CONSIGNMENT AGREEMENT // 2026
          </p>
        </div>
      </div>

      {/* Terms Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10 text-xs sm:text-sm font-mono-num text-zinc-300 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            01. ARCHIVAL CAPSULE & DROP INTEGRITY
          </h2>
          <p>
            Every silhouette produced by <strong className="text-white">THE DRIP OFF</strong> is milled and tailored 
            in strictly limited production quantities capped at 150 individually serialized units per style. Placing an 
            item in your shopping bag holds a provisional allocation for 15 minutes before re-entering public vault availability.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            02. STRICT ANTI-BOT & FAIR ACCESS DIRECTIVE
          </h2>
          <p>
            We strictly enforce a limit of two units per silhouette per registered client ID. Orders originating from proxy 
            networks, known bot scripts, or speculative multi-account exploits will be cancelled immediately with a 10% 
            restocking penalty allocated to server maintenance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            03. DISPATCH & CUSTOMS RESPONSIBILITY
          </h2>
          <p>
            Consignments are fulfilled via DHL Express or specialized armored courier. For all orders delivering to the 
            United States, European Union, United Kingdom, and Japan, import duties and clearance fees are fully covered 
            at checkout with zero unexpected destination surcharges.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            04. RETURNS & TAMPER-EVIDENT SEALS
          </h2>
          <p>
            Garments may be returned within 30 days of confirmed carrier delivery. All returns must possess the original 
            unbroken monochrome security ribbon attached to the interior label. Items exhibiting signs of wear, fragrance, 
            or altered stitching will be returned to the client without refund.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            05. INTELLECTUAL PROPERTY
          </h2>
          <p>
            All architectural patterns, textile blends, campaign photography, typography matrices, and proprietary trademarks 
            belong solely to THE DRIP OFF CORP. Any unauthorized commercial duplication or counterfeit reproduction 
            will be prosecuted to the maximum extent of international copyright conventions.
          </p>
        </section>
      </div>
    </div>
  );
};
