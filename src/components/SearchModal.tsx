import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';
import { useShop } from '../context/ShopContext';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigateTo } = useShop();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return SAMPLE_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category_name.toLowerCase().includes(q) ||
        p.fit.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const popularSearches = ['Oversized Tee', 'Baggy Pants', 'Tactical Overshirt', 'Trench Jacket', 'Puffer'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={() => setIsSearchOpen(false)}
        className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity"
      />

      <div className="relative min-h-screen flex items-start justify-center pt-20 px-4 sm:px-6">
        <div className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Search Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <span className="text-[10px] font-mono-num uppercase tracking-[0.2em] text-zinc-500">
              SEARCH THE MONOCHROME ARCHIVE
            </span>
            <button
              onClick={() => setIsSearchOpen(false)}
              className="text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Input */}
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-zinc-500" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search garments, silhouettes, fabrics (e.g. 520 GSM, Puffer)..."
              className="w-full bg-zinc-900 border border-zinc-800 pl-12 pr-4 py-4 text-sm sm:text-base font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white transition-colors"
            />
          </div>

          {/* Quick Keywords */}
          {!query && (
            <div className="space-y-3">
              <span className="text-xs uppercase font-mono-num text-zinc-500 block">
                SUGGESTED DROPS & SILHOUETTES:
              </span>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="text-xs font-mono-num text-zinc-300 bg-zinc-900 hover:bg-white hover:text-black px-3 py-1.5 border border-zinc-800 transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results List */}
          {query && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono-num text-zinc-500">
                <span>FOUND {filteredProducts.length} RESULT{filteredProducts.length === 1 ? '' : 'S'}</span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-10 text-zinc-500 font-mono-num text-xs">
                  NO PIECES MATCHING "{query.toUpperCase()}". TRY SEARCHING FOR "HOODIE" OR "CARGO".
                </div>
              ) : (
                <div className="divide-y divide-zinc-900 max-h-96 overflow-y-auto pr-2 space-y-2">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setIsSearchOpen(false);
                        navigateTo('product-details', { productId: p.id });
                      }}
                      className="pt-2 flex items-center justify-between group hover:bg-zinc-900/50 p-2 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-14 object-cover bg-zinc-900 border border-zinc-800 group-hover:border-zinc-500 transition-colors"
                        />
                        <div>
                          <span className="text-[10px] font-mono-num uppercase text-zinc-400 font-semibold block">
                            {p.category_name}
                          </span>
                          <h4 className="text-xs font-semibold text-white group-hover:text-zinc-200 transition-colors">
                            {p.name}
                          </h4>
                          <span className="text-xs font-mono-num text-zinc-400">
                            ${p.price}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-200 group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
