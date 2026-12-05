import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, X } from 'lucide-react';
import { CATEGORIES } from '../data/sampleProducts';

export interface StreetwearFilterState {
  availability: 'all' | 'in-stock' | 'sale';
  maxPrice: number;
  sizes: string[];
  category: string;
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc';
}

interface StreetwearFilterBarProps {
  filterState: StreetwearFilterState;
  onFilterChange: (newState: StreetwearFilterState) => void;
  productCount: number;
  totalCount?: number;
}

export const StreetwearFilterBar: React.FC<StreetwearFilterBarProps> = ({
  filterState,
  onFilterChange,
  productCount,
}) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const toggleSize = (size: string) => {
    const newSizes = filterState.sizes.includes(size)
      ? filterState.sizes.filter((s) => s !== size)
      : [...filterState.sizes, size];
    onFilterChange({ ...filterState, sizes: newSizes });
  };

  const resetFilters = () => {
    onFilterChange({
      availability: 'all',
      maxPrice: 800,
      sizes: [],
      category: 'all',
      sortBy: 'featured',
    });
    setOpenDropdown(null);
  };

  const hasActiveFilters =
    filterState.availability !== 'all' ||
    filterState.maxPrice < 800 ||
    filterState.sizes.length > 0 ||
    filterState.category !== 'all';

  return (
    <div
      ref={containerRef}
      className="bg-black border-y border-zinc-900 py-3.5 px-4 sm:px-6 lg:px-8 text-xs font-mono-num select-none sticky top-20 z-30 backdrop-blur-md bg-black/95 transition-all"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
        {/* Left Side: Filter Label + Filter Pill Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="font-bold uppercase tracking-widest text-zinc-400 mr-1.5 shrink-0 text-[11px] sm:text-xs">
            FILTER:
          </span>

          {/* 1. AVAILABILITY */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown('availability')}
              className={`px-3 py-1.5 border uppercase tracking-wider text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors ${
                filterState.availability !== 'all' || openDropdown === 'availability'
                  ? 'border-white bg-white text-black font-bold'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white'
              }`}
            >
              <span>
                {filterState.availability === 'in-stock'
                  ? 'IN STOCK'
                  : filterState.availability === 'sale'
                  ? 'ON SALE'
                  : 'AVAILABILITY'}
              </span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {openDropdown === 'availability' && (
              <div className="absolute top-full left-0 mt-1.5 w-44 bg-zinc-950 border border-zinc-700 shadow-2xl p-2 z-50 flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ ...filterState, availability: 'all' });
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs cursor-pointer hover:bg-zinc-900 ${
                    filterState.availability === 'all' ? 'text-white font-bold bg-zinc-900' : 'text-zinc-400'
                  }`}
                >
                  <span>ALL PIECES</span>
                  {filterState.availability === 'all' && <Check className="w-3 h-3 text-white" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ ...filterState, availability: 'in-stock' });
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs cursor-pointer hover:bg-zinc-900 ${
                    filterState.availability === 'in-stock' ? 'text-white font-bold bg-zinc-900' : 'text-zinc-400'
                  }`}
                >
                  <span>IN STOCK ONLY</span>
                  {filterState.availability === 'in-stock' && <Check className="w-3 h-3 text-white" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ ...filterState, availability: 'sale' });
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs cursor-pointer hover:bg-zinc-900 ${
                    filterState.availability === 'sale' ? 'text-white font-bold bg-zinc-900' : 'text-zinc-400'
                  }`}
                >
                  <span>ARCHIVE SALE (DISCOUNT)</span>
                  {filterState.availability === 'sale' && <Check className="w-3 h-3 text-white" />}
                </button>
              </div>
            )}
          </div>

          {/* 2. PRICE */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown('price')}
              className={`px-3 py-1.5 border uppercase tracking-wider text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors ${
                filterState.maxPrice < 800 || openDropdown === 'price'
                  ? 'border-white bg-white text-black font-bold'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white'
              }`}
            >
              <span>{filterState.maxPrice < 800 ? `< $${filterState.maxPrice}` : 'PRICE'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {openDropdown === 'price' && (
              <div className="absolute top-full left-0 mt-1.5 w-48 bg-zinc-950 border border-zinc-700 shadow-2xl p-2.5 z-50 flex flex-col gap-1.5">
                <span className="text-[10px] text-zinc-500 uppercase px-1">MAX PRICE</span>
                {[
                  { label: 'ALL PRICES', value: 800 },
                  { label: 'UNDER $180', value: 180 },
                  { label: 'UNDER $280', value: 280 },
                  { label: 'UNDER $450', value: 450 },
                ].map((tier) => (
                  <button
                    key={tier.value}
                    type="button"
                    onClick={() => {
                      onFilterChange({ ...filterState, maxPrice: tier.value });
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs cursor-pointer hover:bg-zinc-900 ${
                      filterState.maxPrice === tier.value ? 'text-white font-bold bg-zinc-900' : 'text-zinc-400'
                    }`}
                  >
                    <span>{tier.label}</span>
                    {filterState.maxPrice === tier.value && <Check className="w-3 h-3 text-white" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 3. SIZE */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown('size')}
              className={`px-3 py-1.5 border uppercase tracking-wider text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors ${
                filterState.sizes.length > 0 || openDropdown === 'size'
                  ? 'border-white bg-white text-black font-bold'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white'
              }`}
            >
              <span>
                {filterState.sizes.length > 0 ? `SIZE (${filterState.sizes.length})` : 'SIZE'}
              </span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {openDropdown === 'size' && (
              <div className="absolute top-full left-0 mt-1.5 w-48 bg-zinc-950 border border-zinc-700 shadow-2xl p-2.5 z-50">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                  <span className="text-[10px] text-zinc-500 uppercase">SELECT SIZES</span>
                  {filterState.sizes.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onFilterChange({ ...filterState, sizes: [] })}
                      className="text-[9.5px] text-zinc-400 hover:text-white"
                    >
                      CLEAR
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {ALL_SIZES.map((sz) => {
                    const isSelected = filterState.sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleSize(sz)}
                        className={`py-1.5 text-center text-xs border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-white bg-white text-black font-bold'
                            : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-600'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 4. BRAND / CATEGORY */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleDropdown('category')}
              className={`px-3 py-1.5 border uppercase tracking-wider text-[11px] flex items-center gap-1.5 cursor-pointer transition-colors ${
                filterState.category !== 'all' || openDropdown === 'category'
                  ? 'border-white bg-white text-black font-bold'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600 hover:text-white'
              }`}
            >
              <span>
                {filterState.category !== 'all'
                  ? CATEGORIES.find((c) => c.slug === filterState.category)?.name || 'CATEGORY'
                  : 'BRAND / CATEGORY'}
              </span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {openDropdown === 'category' && (
              <div className="absolute top-full left-0 mt-1.5 w-52 bg-zinc-950 border border-zinc-700 shadow-2xl p-2 z-50 flex flex-col gap-1 max-h-64 overflow-y-auto">
                <button
                  type="button"
                  onClick={() => {
                    onFilterChange({ ...filterState, category: 'all' });
                    setOpenDropdown(null);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs cursor-pointer hover:bg-zinc-900 ${
                    filterState.category === 'all' ? 'text-white font-bold bg-zinc-900' : 'text-zinc-400'
                  }`}
                >
                  <span>ALL ARCHIVES</span>
                  {filterState.category === 'all' && <Check className="w-3 h-3 text-white" />}
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onFilterChange({ ...filterState, category: cat.slug });
                      setOpenDropdown(null);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between text-xs cursor-pointer hover:bg-zinc-900 ${
                      filterState.category === cat.slug ? 'text-white font-bold bg-zinc-900' : 'text-zinc-400'
                    }`}
                  >
                    <span>{cat.name}</span>
                    {filterState.category === cat.slug && <Check className="w-3 h-3 text-white" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Clear Active Filters pill */}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="px-2.5 py-1.5 text-[11px] text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer shrink-0 underline ml-1"
            >
              <X className="w-3 h-3" />
              <span>RESET</span>
            </button>
          )}
        </div>

        {/* Right Side: Sort By + Product Count matching screenshot */}
        <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pt-1 md:pt-0 border-t md:border-t-0 border-zinc-900">
          <div className="flex items-center gap-1.5 text-[11px] sm:text-xs">
            <span className="text-zinc-500 font-bold uppercase tracking-wider">SORT BY:</span>
            <div className="relative">
              <select
                value={filterState.sortBy}
                onChange={(e) =>
                  onFilterChange({
                    ...filterState,
                    sortBy: e.target.value as StreetwearFilterState['sortBy'],
                  })
                }
                className="bg-black text-white border border-zinc-800 hover:border-zinc-600 px-2.5 py-1 text-[11px] uppercase tracking-wider cursor-pointer focus:outline-hidden"
              >
                <option value="featured">CURATED SELECTION</option>
                <option value="newest">DATE, NEW TO OLD</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
              </select>
            </div>
          </div>

          <span className="text-[11px] sm:text-xs font-mono-num text-zinc-400 font-bold uppercase tracking-wider shrink-0">
            {productCount} PRODUCTS
          </span>
        </div>
      </div>
    </div>
  );
};
