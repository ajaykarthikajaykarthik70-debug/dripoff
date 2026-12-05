import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, RefreshCw } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { SAMPLE_PRODUCTS, CATEGORIES } from '../data/sampleProducts';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollAnimations';

interface SlideItem {
  id: number;
  tag: string;
  brandKicker: string;
  title: string;
  subtitle: string;
  ctaText: string;
  image: string;
  categorySlug?: string;
  isCoverFit?: boolean;
}

const HERO_SLIDES: SlideItem[] = [
  {
    id: 1,
    brandKicker: 'THE DRIP OFF',
    tag: 'ARCHIVE 2026 // DROP 08',
    title: 'GET YOUR FITS',
    subtitle: 'High-density unbrushed 380–520 GSM textiles engineered with architectural boxy drop lines and industrial silver hardware.',
    ctaText: 'SHOP THE DROP',
    image: '/public/assets/aistudio/Screenshot_2026-11-09_185952_d12ce0b2.png',
    categorySlug: 'oversized-t-shirts',
    isCoverFit: true,
  },
  {
    id: 2,
    brandKicker: 'THE DRIP OFF',
    tag: 'DROP 07 // DEEP MONOLITH',
    title: 'BUILT FOR THE FEW',
    subtitle: 'Severe minimalist cuts, raw edge hems, and authentic heavyweight garments created for maximum drape and longevity.',
    ctaText: 'SHOP THE DROP',
    image: '/public/assets/aistudio/Screenshot_2026-11-09_190210_a0e47db4.png',
    categorySlug: 'regular-t-shirts',
    isCoverFit: true,
  },
  {
    id: 3,
    brandKicker: 'THE DRIP OFF',
    tag: 'CAMPAIGN 08 // CHROMATIC MONOLITH',
    title: 'ELECTRIC FORM & SILENCE',
    subtitle: 'Weatherproof technical membranes and bonded Japanese cotton twills with aqua-guard sealed hardware.',
    ctaText: 'EXPLORE OUTERWEAR',
    image: '/src/assets/images/hero_streetwear_color_1793805483613.jpg',
    categorySlug: 'jackets',
    isCoverFit: false,
  },
];

export const HomePage: React.FC = () => {
  const { navigateTo, currency, toggleCurrency } = useShop();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Slideshow auto-advance every 6 seconds
  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  // Filtered products for front-page Featured Streetwear showcase
  const filteredProducts = SAMPLE_PRODUCTS.filter((product) => {
    if (activeCategoryFilter === 'all') return true;
    if (activeCategoryFilter === 't-shirts') {
      return product.category_slug.includes('t-shirt');
    }
    return product.category_slug === activeCategoryFilter;
  });

  const bestSellers = SAMPLE_PRODUCTS.filter((p) => p.is_best_seller).slice(0, 4);

  return (
    <div className="min-h-screen bg-black text-white space-y-20 sm:space-y-28 selection:bg-white selection:text-black">
      {/* 1. HERO SLIDESHOW SECTION (Preserved Style with "THE DRIP OFF" Text on Top) */}
      <section className="relative h-[88vh] sm:h-[92vh] w-full overflow-hidden bg-black flex items-end">
        {/* Slide Visuals */}
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className={`w-full h-full object-cover ${
                slide.isCoverFit ? 'object-center sm:object-top' : 'object-center'
              } transition-transform duration-10000 ease-out transform scale-100`}
            />

            {/* Cinematic Gradient Vignettes */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />

            {/* Subtle Brand Watermark matching Screenshot 2 */}
            <div className="absolute bottom-20 sm:bottom-28 right-0 sm:right-6 pointer-events-none select-none overflow-hidden opacity-10">
              <span className="font-brutal text-7xl sm:text-9xl md:text-[14rem] font-black tracking-tighter text-white whitespace-nowrap block">
                THE DRIP OFF
              </span>
            </div>
          </div>
        ))}

        {/* Hero Overlay Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 w-full">
          <div className="max-w-3xl space-y-4 sm:space-y-6">
            {/* Prominent "THE DRIP OFF" Text on Top with Metallic Silver Badge */}
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black/95 border border-slate-700/90 backdrop-blur-xs shadow-md">
                <span className="w-1.5 h-1.5 bg-slate-200" />
                <span className="font-brutal text-xs sm:text-sm font-black tracking-[0.25em] text-silver-metallic uppercase">
                  {HERO_SLIDES[currentSlide].brandKicker}
                </span>
                <span className="text-slate-600 font-mono-num">/</span>
                <span className="text-[10px] sm:text-xs font-luxury uppercase tracking-wider text-slate-300">
                  {HERO_SLIDES[currentSlide].tag}
                </span>
              </div>
            </div>

            {/* Massive Hero Headline with Metallic Depth */}
            <h1 className="font-brutal text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tight text-white leading-[0.9] drop-shadow-[0_4px_25px_rgba(255,255,255,0.18)]">
              {HERO_SLIDES[currentSlide].title}
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-slate-300 max-w-xl font-luxury leading-relaxed tracking-wide drop-shadow-md">
              {HERO_SLIDES[currentSlide].subtitle}
            </p>

            {/* Action Buttons: Solid White Button with Black Text */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                onClick={() => {
                  if (HERO_SLIDES[currentSlide].categorySlug) {
                    navigateTo('category', { categorySlug: HERO_SLIDES[currentSlide].categorySlug });
                  } else {
                    navigateTo('shop');
                  }
                }}
                className="px-8 sm:px-10 py-4 bg-white text-black hover:bg-slate-200 text-xs sm:text-sm font-black uppercase tracking-widest flex items-center gap-3 shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>{HERO_SLIDES[currentSlide].ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigateTo('shop')}
                className="px-6 sm:px-8 py-4 bg-black/90 hover:bg-zinc-900 text-slate-200 hover:text-white text-xs sm:text-sm font-luxury font-bold uppercase tracking-[0.2em] border border-slate-700/90 hover:border-slate-300 backdrop-blur-md transition-all cursor-pointer shadow-lg hover:shadow-slate-400/10"
              >
                VIEW ARCHIVE
              </button>
            </div>
          </div>
        </div>

        {/* Segmented Dash Slide Indicators with Metallic Accent */}
        <div className="absolute bottom-6 right-4 sm:right-8 z-30 flex items-center gap-4 bg-black/90 backdrop-blur-md px-4 sm:px-5 py-2.5 border border-slate-800 shadow-2xl">
          {/* Segmented Horizontal Line Dashes */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 cursor-pointer rounded-none ${
                  idx === currentSlide
                    ? 'w-10 sm:w-14 h-1 bg-gradient-to-r from-slate-200 via-white to-slate-200 shadow-sm shadow-white/40'
                    : 'w-4 sm:w-6 h-0.5 bg-slate-700 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <span className="text-slate-700">|</span>

          {/* Autoplay Toggle */}
          <button
            onClick={() => setIsAutoplay(!isAutoplay)}
            aria-label={isAutoplay ? "Pause slideshow" : "Play slideshow"}
            className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
          >
            {isAutoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          {/* Next & Prev Arrows */}
          <div className="flex items-center gap-1">
            <button
              onClick={prevSlide}
              aria-label="Previous slide"
              className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next slide"
              className="text-slate-400 hover:text-white transition-colors cursor-pointer p-1"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>


      {/* 3. CURATED CATEGORIES (Dark Luxury Aesthetic with Mobile Size Ratio & Desktop Grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <ScrollReveal direction="up" distance={25}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-900">
            <div>
              <span className="text-[10px] font-luxury uppercase tracking-[0.28em] text-slate-400 block font-semibold">
                ARCHITECTURE & SUB-DISCIPLINES
              </span>
              <h2 className="font-brutal text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-silver-metallic mt-1">
                CURATED CATEGORIES
              </h2>
            </div>
            <button
              onClick={() => navigateTo('shop')}
              className="text-xs font-luxury uppercase tracking-wider text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-colors"
            >
              <span>VIEW COMPLETE ARCHIVE</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </ScrollReveal>

        {/* Quick Horizontal Mobile Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none sm:hidden">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => navigateTo('category', { categorySlug: cat.slug })}
              className="px-3 py-1.5 bg-zinc-950 border border-slate-800 text-[10px] font-luxury text-slate-300 hover:text-white hover:border-slate-500 whitespace-nowrap uppercase tracking-wider cursor-pointer active:bg-white active:text-black transition-colors"
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Mobile 2-Column Ratio / PC 5-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {CATEGORIES.map((cat, index) => (
            <ScrollReveal
              key={cat.id}
              direction="up"
              delay={index * 0.06}
              distance={25}
              className={index === 4 ? 'col-span-2 sm:col-span-1' : ''}
            >
              <div
                onClick={() => navigateTo('category', { categorySlug: cat.slug })}
                className={`group relative ${
                  index === 4 ? 'aspect-[16/9] sm:aspect-[3/4]' : 'aspect-[3/4]'
                } bg-zinc-950 border border-slate-800/90 hover:border-slate-400/90 overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-slate-500/10 transition-all duration-300`}
              >
                <img
                  src={cat.coverImage}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                />
                {/* Contrast gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                {/* Top-Left Crisp White Badge */}
                <div className="absolute top-2.5 left-2.5 z-10 bg-white text-black px-2 py-0.5 shadow-md font-mono-num font-extrabold text-[8.5px] sm:text-[9.5px] uppercase tracking-wider">
                  <span>0{index + 1} // {cat.itemCount} PIECES</span>
                </div>

                {/* Bottom Content Area */}
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 flex flex-col justify-end space-y-1 z-10">
                  <span className="text-[9px] font-luxury uppercase tracking-wider text-slate-300 font-semibold truncate">
                    {cat.tagline}
                  </span>
                  <h3 className="font-brutal text-sm sm:text-base lg:text-lg font-black uppercase tracking-wide text-white group-hover:text-silver-metallic transition-all line-clamp-1">
                    {cat.name}
                  </h3>
                  <div className="pt-0.5 flex items-center gap-1 text-[9px] sm:text-[10px] font-luxury text-slate-300 uppercase tracking-widest group-hover:text-white transition-colors">
                    <span>ENTER ARCHIVE</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-slate-400" />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. FEATURED STREETWEAR (Modern, Luxury, Minimal, Dark with Marble & Metallic Silver Accents) */}
      <section className="relative py-10 sm:py-16 bg-neutral-950 overflow-hidden border-y border-slate-900">
        {/* Subtle Luxury Dark Marble & Stone Texture Backdrop */}
        <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-screen bg-repeat [background-size:600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-800 via-neutral-900 to-black" />
        
        {/* Massive Background Ghost Typography Watermark matching Screenshot 3 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-5 whitespace-nowrap">
          <span className="font-brutal text-8xl sm:text-[16rem] lg:text-[22rem] font-black text-white block">
            THE DRIP.OFF
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8 relative z-10">
          {/* Header & Controls */}
          <ScrollReveal direction="up" distance={25}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-900">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 bg-slate-200" />
                  <span className="text-[10px] font-luxury uppercase tracking-[0.28em] text-slate-400 font-semibold">
                    THE DRIP OFF // EXCLUSIVE DROP
                  </span>
                </div>
                <h2 className="font-brutal text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-silver-metallic mt-1">
                  FEATURED STREETWEAR
                </h2>
              </div>

              {/* Right Side Currency & Filter Info */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={toggleCurrency}
                  className="px-3.5 py-1.5 bg-zinc-950 border border-slate-700 hover:border-slate-300 text-xs font-luxury text-slate-300 hover:text-white flex items-center gap-2 transition-all cursor-pointer shadow-xs hover:shadow-slate-400/20"
                  title="Toggle display currency"
                >
                  <RefreshCw className="w-3 h-3 text-slate-400" />
                  <span>CURRENCY: <strong className="text-silver-glow font-bold">{currency} ({currency === 'INR' ? '₹' : '$'})</strong></span>
                </button>

                <button
                  onClick={() => navigateTo('shop')}
                  className="px-4 py-1.5 bg-white text-black hover:bg-slate-200 text-xs font-luxury font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-all shadow-sm"
                >
                  <span>SHOP ALL</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Category Filter Buttons in Luxury Metallic Styling */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: 'all', label: 'ALL DROPS' },
              { id: 't-shirts', label: 'T SHIRTS' },
              { id: 'baggy-pants', label: 'CARGOS & PANTS' },
              { id: 'jackets', label: 'JACKETS' },
              { id: 'shirts', label: 'SHIRTS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategoryFilter(tab.id)}
                className={`px-4 py-2 text-xs font-luxury uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategoryFilter === tab.id
                    ? 'bg-white text-black font-extrabold shadow-md'
                    : 'bg-zinc-950 text-slate-400 border border-slate-800 hover:border-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Product Grid: 2-Column Mobile Ratio / 4-Column PC Desktop (Matching Screenshot 3) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {filteredProducts.slice(0, 8).map((product, index) => (
              <ScrollReveal key={product.id} direction="up" delay={index * 0.05} distance={25}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL HIGH-VOLTAGE CAMPAIGN SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Banner 1: High Voltage Outerwear */}
          <ScrollReveal direction="left" distance={35}>
            <div className="relative aspect-[16/10] bg-zinc-950 border border-slate-800/90 hover:border-slate-400/90 overflow-hidden group shadow-2xl hover:shadow-slate-500/10 transition-all duration-300">
              <img
                src="/src/assets/images/category_jackets_color_1793805485003.jpg"
                alt="Technical Streetwear Capsule"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end space-y-3">
                <span className="inline-block self-start px-2.5 py-1 text-[9px] font-luxury uppercase tracking-[0.22em] bg-black/90 text-slate-200 border border-slate-700 font-bold backdrop-blur-xs">
                  METALLIC ARCHIVE // 640 GSM
                </span>
                <h3 className="font-brutal text-2xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                  WEATHERPROOF TECHNICAL COATS
                </h3>
                <p className="text-xs text-slate-300 font-luxury max-w-sm leading-relaxed">
                  Engineered with storm plackets, sealed zips, and exaggerated drop shoulder lines.
                </p>
                <button
                  onClick={() => navigateTo('category', { categorySlug: 'jackets' })}
                  className="self-start mt-2 px-6 py-3 bg-white text-black hover:bg-slate-200 text-xs font-black uppercase tracking-widest shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  EXPLORE JACKETS
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Banner 2: Volumetric Cargos & Baggy Pants */}
          <ScrollReveal direction="right" distance={35}>
            <div className="relative aspect-[16/10] bg-zinc-950 border border-slate-800/90 hover:border-slate-400/90 overflow-hidden group shadow-2xl hover:shadow-slate-500/10 transition-all duration-300">
              <img
                src="/src/assets/images/lookbook_hoodie_color_1793805484607.jpg"
                alt="Articulated Cargos & Heavyweight Fleece"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end space-y-3">
                <span className="inline-block self-start px-2.5 py-1 text-[9px] font-luxury uppercase tracking-[0.22em] bg-black/90 text-slate-200 border border-slate-700 font-bold backdrop-blur-xs">
                  WIDE-LEG // ARTICULATED
                </span>
                <h3 className="font-brutal text-2xl sm:text-4xl font-black uppercase tracking-tight text-white leading-tight">
                  TACTICAL BAGGY CARGOS
                </h3>
                <p className="text-xs text-slate-300 font-luxury max-w-sm leading-relaxed">
                  Double knee darts, 8-pocket tactical configuration, and adjustable hem drawcords.
                </p>
                <button
                  onClick={() => navigateTo('category', { categorySlug: 'baggy-pants' })}
                  className="self-start mt-2 px-6 py-3 bg-white text-black hover:bg-slate-200 text-xs font-black uppercase tracking-widest shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  DISCOVER CARGOS
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <ScrollReveal direction="up" distance={25}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-900">
            <div>
              <span className="text-[10px] font-luxury uppercase tracking-[0.28em] text-slate-400 block font-semibold">
                MOST COVETED SILHOUETTES
              </span>
              <h2 className="font-brutal text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-silver-metallic mt-1">
                BEST SELLERS
              </h2>
            </div>
            <button
              onClick={() => navigateTo('shop')}
              className="text-xs font-luxury uppercase tracking-wider text-slate-300 hover:text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-colors"
            >
              <span>VIEW ALL BEST SELLERS</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {bestSellers.map((product, index) => (
            <ScrollReveal key={product.id} direction="up" delay={index * 0.08} distance={30}>
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 7. BRAND ATELIER MANIFESTO */}
      <section className="border-t border-slate-900 pt-16 sm:pt-20 pb-12 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <ScrollReveal direction="left" distance={30}>
                <span className="text-[10px] font-luxury uppercase tracking-[0.3em] text-slate-400 block">
                  CRAFTSMANSHIP & ATELIER
                </span>

                <h2 className="font-brutal text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight mt-2 text-silver-glow">
                  THE ARCHITECTURE OF HEAVYWEIGHT DRAPING
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 font-luxury leading-relaxed tracking-wide mt-4">
                  Streetwear is not disposable fast fashion. We engineer each garment from raw fiber, 
                  milling custom 380–520 GSM loopback cottons that hold their geometric structure. 
                  Every drop is limited to 150 pieces per colorway.
                </p>

                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-900 mt-6">
                  <div>
                    <span className="font-brutal text-2xl sm:text-3xl font-black text-silver-metallic block">520 GSM</span>
                    <span className="text-[11px] font-luxury uppercase text-slate-400 tracking-wider">Custom Milled Cotton</span>
                  </div>
                  <div>
                    <span className="font-brutal text-2xl sm:text-3xl font-black text-silver-metallic block">150 PCS</span>
                    <span className="text-[11px] font-luxury uppercase text-slate-400 tracking-wider">Maximum Batch Size</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => navigateTo('about')}
                    className="px-8 py-3.5 bg-white hover:bg-slate-200 text-black text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                  >
                    READ ATELIER MANIFESTO
                  </button>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 relative">
              <ScrollReveal direction="right" distance={30}>
                <div className="relative aspect-[4/3] bg-zinc-900 border border-slate-800 hover:border-slate-400/80 overflow-hidden shadow-2xl transition-all">
                  <img
                    src="/src/assets/images/editorial_story_craft_1793803822244.jpg"
                    alt="Tailoring craftsmanship at THE DRIP.OFF studio"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/90 backdrop-blur-md px-3 py-1.5 border border-slate-700 text-[10px] font-luxury text-slate-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-slate-200" />
                    <span>THE DRIP OFF · TOKYO / MUMBAI ARCHIVE</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
