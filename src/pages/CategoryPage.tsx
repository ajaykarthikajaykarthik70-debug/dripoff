import React, { useState, useEffect } from 'react';
import { ArrowLeft, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, SAMPLE_PRODUCTS } from '../data/sampleProducts';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollAnimations';

export const CategoryPage: React.FC = () => {
  const { selectedCategorySlug, navigateTo } = useShop();
  const [activeSlug, setActiveSlug] = useState<string>(selectedCategorySlug || 'oversized-t-shirts');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Keep activeSlug in sync if parent passed another
  useEffect(() => {
    if (selectedCategorySlug) {
      setActiveSlug(selectedCategorySlug);
    }
  }, [selectedCategorySlug]);

  const currentCategory =
    CATEGORIES.find((c) => c.slug === activeSlug) || CATEGORIES[0];

  const categoryProducts = SAMPLE_PRODUCTS.filter(
    (p) => p.category_slug === activeSlug
  ).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'newest') return (b.is_new_arrival ? 1 : 0) - (a.is_new_arrival ? 1 : 0);
    return 0;
  });

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Category Hero / Editorial Banner */}
      <div className="relative h-[48vh] sm:h-[55vh] w-full overflow-hidden bg-zinc-950 flex items-end">
        <img
          src={currentCategory.coverImage}
          alt={currentCategory.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 scale-100 hover:scale-105"
        />
        {/* Ambient atmospheric tint */}
        <div className="absolute inset-0 bg-zinc-950/30 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
          <div className="max-w-2xl space-y-4">
            <button
              onClick={() => navigateTo('shop')}
              className="inline-flex items-center gap-1.5 text-xs font-mono-num text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>RETURN TO ALL COLLECTIONS</span>
            </button>

            <div className="inline-flex items-center gap-2 text-xs font-mono-num uppercase tracking-[0.25em] text-zinc-300">
              <span className="w-2 h-0.5 bg-zinc-400 shadow-sm shadow-zinc-400/50" />
              <span>DISCIPLINE // {currentCategory.tagline}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {currentCategory.name}
            </h1>

            <p className="text-xs sm:text-sm text-zinc-300 font-mono-num max-w-lg leading-relaxed">
              {currentCategory.description}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Category Switcher Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-900">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveSlug(cat.slug)}
                className={`px-3.5 py-1.5 text-xs font-mono-num uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                  activeSlug === cat.slug
                    ? 'bg-white text-black font-bold shadow-md hover:bg-zinc-200'
                    : 'text-zinc-400 hover:text-white bg-zinc-900/80 hover:bg-zinc-800'
                }`}
              >
                {cat.name} ({cat.itemCount})
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-[11px] font-mono-num text-zinc-500 uppercase">SORT:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-zinc-900 border border-zinc-800 text-xs font-mono-num text-white px-3 py-1.5 focus:outline-hidden cursor-pointer"
            >
              <option value="featured">CURATED SELECTION</option>
              <option value="price-low">PRICE: ASCENDING</option>
              <option value="price-high">PRICE: DESCENDING</option>
            </select>
          </div>
        </div>

        {/* Category Products Grid */}
        <div className="pt-8">
          <div className="flex items-center justify-between pb-6 text-xs font-mono-num text-zinc-500">
            <span>SHOWING {categoryProducts.length} ARCHIVAL SILHOUETTES IN {currentCategory.name.toUpperCase()}</span>
          </div>

          {categoryProducts.length === 0 ? (
            <div className="border border-zinc-900 p-16 text-center space-y-4">
              <p className="font-mono-num text-zinc-400 text-xs uppercase tracking-widest">
                NO PIECES CURRENTLY ACTIVE IN THIS CATEGORY ARCHIVE
              </p>
              <button
                onClick={() => navigateTo('shop')}
                className="px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
              >
                DISCOVER ALL PIECES
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
              {categoryProducts.map((product, index) => (
                <ScrollReveal key={product.id} direction="up" delay={Math.min((index % 6) * 0.07, 0.35)} distance={25}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
