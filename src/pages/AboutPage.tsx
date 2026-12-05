import React from 'react';
import { ArrowRight, Compass, Shield, Scissors, Layers } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ScrollReveal } from '../components/ScrollAnimations';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Hero Banner */}
      <section className="relative h-[65vh] sm:h-[75vh] w-full overflow-hidden bg-zinc-950 flex items-end">
        <img
          src="/src/assets/images/hero_streetwear_color_1793805483613.jpg"
          alt="THE DRIP OFF campaign"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 scale-100 hover:scale-105"
        />
        <div className="absolute inset-0 bg-zinc-950/30 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 w-full">
          <div className="max-w-3xl space-y-4">
            <span className="text-[10px] font-mono-num uppercase tracking-[0.3em] text-zinc-400 block font-semibold">
              HOUSE MANIFESTO // EST. 2024
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              THE ARCHITECTURE OF SILENCE & PROPORTION
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 font-mono-num max-w-xl leading-relaxed">
              Streetwear freed from logos and noise. Redefined through monumental physical weight, 
              severe geometric tailoring, and high-voltage chromatic mastery.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal direction="left" distance={30}>
              <span className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-500 block">
                01 // THE CORE THESIS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight mt-2">
                BEYOND CASUALWEAR: STRUCTURAL MONOLITHS
              </h2>
              <div className="space-y-4 text-xs sm:text-sm font-mono-num text-zinc-400 leading-relaxed mt-4">
                <p>
                  In an era overwhelmed by disposable digital hype and neon logos, 
                  <strong className="text-white"> THE DRIP OFF </strong> stands for absolute silence. 
                  We treat every garment not as temporary merchandise, but as wearable brutalist architecture.
                </p>
                <p>
                  Our silhouettes are constructed from the ground up to dictate their own posture. 
                  When you wear our 520 GSM loopback fleece or our 640 GSM double-faced twill trench coats, 
                  the fabric doesn’t collapse against the body—it commands the surrounding space.
                </p>
              </div>

              <div className="pt-4 flex items-center gap-6 text-xs font-mono-num text-zinc-500 border-t border-zinc-900 mt-6">
                <div>
                  <span className="text-white font-bold text-lg block">ZERO</span>
                  <span>Visible Plastic Blends</span>
                </div>
                <div className="w-px h-8 bg-zinc-800" />
                <div>
                  <span className="text-white font-bold text-lg block">150 PCS</span>
                  <span>Strict Production Cap</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6 relative">
            <ScrollReveal direction="right" distance={30}>
              <div className="absolute -inset-1 bg-gradient-to-r from-zinc-700/20 to-zinc-600/20 blur-xl rounded-xs opacity-60 pointer-events-none" />
              <div className="relative aspect-[4/3] bg-zinc-900 border border-zinc-800 hover:border-zinc-700 overflow-hidden shadow-2xl transition-all">
                <img
                  src="/src/assets/images/editorial_story_craft_1793803822244.jpg"
                  alt="Studio tailoring craftsmanship"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute bottom-4 left-4 bg-black/80 px-3 py-1 border border-zinc-700 text-[10px] font-mono-num text-zinc-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-pulse" />
                  <span>FABRIC CUTTING & DRAFTING · STUDIO MILANO</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 4 Pillars of Craftsmanship */}
        <div className="border-t border-zinc-900 pt-16 space-y-12">
          <ScrollReveal direction="up" distance={20}>
            <div className="text-center max-w-xl mx-auto space-y-2">
              <span className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-400 font-semibold block">
                DISCIPLINE & PRINCIPLES
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                ENGINEERED FOR PERMANENCE
              </h3>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ScrollReveal direction="up" delay={0.05} distance={25}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 space-y-3 transition-colors h-full">
                <Layers className="w-6 h-6 text-zinc-300" />
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  EXTREME GSM DENSITY
                </h4>
                <p className="text-xs font-mono-num text-zinc-400 leading-relaxed">
                  We mill bespoke cotton textiles weighing between 340 and 640 grams per square meter, 
                  yielding an architectural rigidity unobtainable through standard off-the-rack mills.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.12} distance={25}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 space-y-3 transition-colors h-full">
                <Scissors className="w-6 h-6 text-zinc-300" />
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  MATHEMATICAL PATTERNS
                </h4>
                <p className="text-xs font-mono-num text-zinc-400 leading-relaxed">
                  Drop shoulders, articulated ergonomic knee darts, and zero-drawstring hoods designed 
                  to eliminate visual clutter and emphasize pristine negative space.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.19} distance={25}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 space-y-3 transition-colors h-full">
                <Shield className="w-6 h-6 text-zinc-300" />
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  INDUSTRIAL HARDWARE
                </h4>
                <p className="text-xs font-mono-num text-zinc-400 leading-relaxed">
                  Custom zinc-alloy carabiners, heavy reverse-coil matte black zippers, and military-spec 
                  load-bearing webbing rated for generational longevity.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.26} distance={25}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 space-y-3 transition-colors h-full">
                <Compass className="w-6 h-6 text-zinc-300" />
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  CHROMATIC PRECISION
                </h4>
                <p className="text-xs font-mono-num text-zinc-400 leading-relaxed">
                  Deep charcoal, royal violet, solar amber, and obsidian. Saturated vat-dyed tones engineered 
                  with intense color fastness and structural presence.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Global Ateliers */}
        <div className="border-t border-zinc-900 pt-16 space-y-8">
          <ScrollReveal direction="up" distance={20}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-400 font-semibold block">
                  GLOBAL FOOTPRINT
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white mt-1">
                  STUDIOS & PRIVATE SHOWROOMS
                </h3>
              </div>
              <button
                onClick={() => navigateTo('contact')}
                className="text-xs font-mono-num uppercase tracking-wider text-zinc-300 hover:text-white underline underline-offset-4 self-start sm:self-auto cursor-pointer transition-colors"
              >
                BOOK PRIVATE APPOINTMENT →
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono-num">
            <ScrollReveal direction="up" delay={0.06} distance={20}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 space-y-2 h-full">
                <span className="text-[10px] uppercase text-zinc-400 block font-semibold">ATELIER 01</span>
                <h4 className="font-bold text-white text-base">TOKYO // AOYAMA</h4>
                <p className="text-zinc-400">5-7-22 Minamiaoyama, Minato-ku</p>
                <p className="text-zinc-500 text-[11px] pt-2">Textile R&D & Pattern Engineering</p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.12} distance={20}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 space-y-2 h-full">
                <span className="text-[10px] uppercase text-zinc-400 block font-semibold">ATELIER 02</span>
                <h4 className="font-bold text-white text-base">NEW YORK // SOHO</h4>
                <p className="text-zinc-400">483 Broadway, Floor 4</p>
                <p className="text-zinc-500 text-[11px] pt-2">Private Client Fitting & Archive Vault</p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.18} distance={20}>
              <div className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 space-y-2 h-full">
                <span className="text-[10px] uppercase text-zinc-400 block font-semibold">ATELIER 03</span>
                <h4 className="font-bold text-white text-base">MILAN // BRERA</h4>
                <p className="text-zinc-400">Via Fiori Chiari 14</p>
                <p className="text-zinc-500 text-[11px] pt-2">Wool Tailoring & Leather Craftsmanship</p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* CTA Banner */}
        <ScrollReveal direction="up" distance={25}>
          <div className="border border-zinc-800 bg-zinc-950 p-10 sm:p-14 text-center space-y-4 relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-800/10 via-transparent to-zinc-800/10 pointer-events-none" />
            <span className="text-xs font-mono-num uppercase tracking-[0.25em] text-zinc-400 font-semibold block">
              EXPERIENCE THE PROPORTIONS
            </span>
            <h3 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              EXPLORE CHROMATIC ARCHIVE
            </h3>
            <p className="text-xs sm:text-sm font-mono-num text-zinc-400 max-w-md mx-auto">
              Limited numbered consignments available now with complimentary global courier delivery.
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigateTo('shop')}
                className="px-8 py-4 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-widest inline-flex items-center gap-2 shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>ENTER COLLECTION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
