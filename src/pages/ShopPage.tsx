import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { ProductRow } from '../types/database';
import { CATEGORIES } from '../data/sampleProducts';
import { productService } from '../services/productService';
import { ProductCard } from '../components/ProductCard';
import { ScrollReveal } from '../components/ScrollAnimations';
import { StreetwearFilterBar, StreetwearFilterState } from '../components/StreetwearFilterBar';

export const ShopPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(800);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [onSaleOnly, setOnSaleOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc'>('featured');

  const [products, setProducts] = useState<ProductRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch through Supabase-ready service layer
  useEffect(() => {
    setIsLoading(true);
    productService
      .getProducts({
        categorySlug: selectedCategory,
        searchQuery,
        maxPrice: priceRange,
        sizes: selectedSizes,
        colors: [],
        inStockOnly,
        onSaleOnly,
        sortBy,
      })
      .then((data) => {
        setProducts(data);
        setIsLoading(false);
      });
  }, [selectedCategory, searchQuery, priceRange, selectedSizes, inStockOnly, onSaleOnly, sortBy]);

  const toggleSize = (sz: string) => {
    setSelectedSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    selectedSizes.length > 0 ||
    priceRange < 800 ||
    inStockOnly ||
    onSaleOnly;

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedSizes([]);
    setPriceRange(800);
    setInStockOnly(false);
    setOnSaleOnly(false);
    setSortBy('featured');
  };

  const currentFilterState: StreetwearFilterState = {
    availability: inStockOnly ? 'in-stock' : onSaleOnly ? 'sale' : 'all',
    maxPrice: priceRange,
    sizes: selectedSizes,
    category: selectedCategory,
    sortBy,
  };

  const handleFilterBarChange = (newState: StreetwearFilterState) => {
    setInStockOnly(newState.availability === 'in-stock');
    setOnSaleOnly(newState.availability === 'sale');
    setPriceRange(newState.maxPrice);
    setSelectedSizes(newState.sizes);
    setSelectedCategory(newState.category);
    setSortBy(newState.sortBy);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Editorial Header */}
      <section className="border-b border-zinc-900 bg-zinc-950 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono-num uppercase tracking-[0.3em] text-zinc-400 block font-semibold">
                THE DRIP OFF // ARCHIVE CATALOG
              </span>
              <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mt-1">
                ALL COLLECTIONS
              </h1>
            </div>

            {/* Realtime Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search silhouettes..."
                className="w-full bg-black border border-zinc-800 pl-9 pr-8 py-2 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Streetwear Filter & Sort Bar matching thelastape.in screenshot */}
      <StreetwearFilterBar
        filterState={currentFilterState}
        onFilterChange={handleFilterBarChange}
        productCount={products.length}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Active Filters Pill Bar */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num text-zinc-400 bg-zinc-950 p-2.5 sm:p-3 border border-zinc-900">
            <span className="text-zinc-500 uppercase text-[11px]">ACTIVE FILTERS:</span>

            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-white text-[11px]">
                {CATEGORIES.find((c) => c.slug === selectedCategory)?.name || selectedCategory}
                <button onClick={() => setSelectedCategory('all')} className="hover:text-red-400 ml-1 cursor-pointer">
                  ×
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-white text-[11px]">
                "{searchQuery}"
                <button onClick={() => setSearchQuery('')} className="hover:text-red-400 ml-1 cursor-pointer">
                  ×
                </button>
              </span>
            )}

            {selectedSizes.map((sz) => (
              <span key={sz} className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-white text-[11px]">
                SIZE {sz}
                <button onClick={() => toggleSize(sz)} className="hover:text-red-400 ml-1 cursor-pointer">
                  ×
                </button>
              </span>
            ))}

            {priceRange < 800 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-white text-[11px]">
                UNDER ${priceRange}
                <button onClick={() => setPriceRange(800)} className="hover:text-red-400 ml-1 cursor-pointer">
                  ×
                </button>
              </span>
            )}

            {inStockOnly && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-white text-[11px]">
                IN STOCK
                <button onClick={() => setInStockOnly(false)} className="hover:text-red-400 ml-1 cursor-pointer">
                  ×
                </button>
              </span>
            )}

            {onSaleOnly && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-white text-[11px]">
                ARCHIVE DISCOUNT
                <button onClick={() => setOnSaleOnly(false)} className="hover:text-red-400 ml-1 cursor-pointer">
                  ×
                </button>
              </span>
            )}

            <button
              onClick={clearAllFilters}
              className="text-zinc-500 hover:text-white underline ml-auto text-[11px] cursor-pointer"
            >
              CLEAR ALL
            </button>
          </div>
        )}

        {/* Empty State or 2-col Mobile / 4-col PC Grid */}
        {products.length === 0 ? (
          <div className="border border-zinc-900 p-16 text-center space-y-4">
            <p className="font-mono-num text-zinc-400 text-xs uppercase tracking-widest">
              NO PIECES MATCH YOUR CURRENT FILTER CRITERIA
            </p>
            <button
              onClick={clearAllFilters}
              className="px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              RESET SPECIFICATIONS
            </button>
          </div>
        ) : (
          /* Product Grid: 2 columns on Mobile Phone, 3 columns on tablet, 4 columns on PC Desktop */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {products.map((product, index) => (
              <ScrollReveal key={product.id} direction="up" delay={Math.min((index % 8) * 0.05, 0.3)} distance={25}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
