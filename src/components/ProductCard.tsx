import React, { useState } from 'react';
import { Heart, Plus, Check, Bell, Flame } from 'lucide-react';
import { ProductRow } from '../types/database';
import { useShop } from '../context/ShopContext';
import { RestockWaitlistModal } from './RestockWaitlistModal';

interface ProductCardProps {
  product: ProductRow;
  priority?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateTo, toggleWishlist, isInWishlist, addToCart, formatPrice } = useShop();
  const [selectedQuickSize, setSelectedQuickSize] = useState<string | null>(null);
  const [showQuickSizes, setShowQuickSizes] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [waitlistSize, setWaitlistSize] = useState<string>(product.sizes[0] || 'M');

  const isSaved = isInWishlist(product.id);
  const isSoldOut = !product.is_available || product.total_stock === 0;
  const isLowStock = !isSoldOut && product.total_stock <= 4;
  const hasDiscount = Boolean(product.original_price && product.original_price > product.price);

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button')) return;
    navigateTo('product-details', { productId: product.id });
  };

  const handleQuickAdd = (size: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const stockForSize = product.size_stock?.[size] ?? 0;
    if (stockForSize <= 0) {
      setWaitlistSize(size);
      setIsWaitlistOpen(true);
      return;
    }

    setSelectedQuickSize(size);
    addToCart(product, size, product.colors[0]?.name || 'Standard', 1);
    setTimeout(() => {
      setSelectedQuickSize(null);
      setShowQuickSizes(false);
    }, 1200);
  };

  const categoryBadgeText = product.category_slug.includes('t-shirt')
    ? 'T SHIRTS'
    : product.category_slug === 'baggy-pants'
    ? 'CARGOS'
    : product.category_name.toUpperCase();

  return (
    <>
      <div
        onClick={handleCardClick}
        className={`group flex flex-col bg-zinc-950 border transition-all duration-300 cursor-pointer overflow-hidden relative rounded-none hover:-translate-y-1.5 ${
          isSoldOut
            ? 'border-zinc-800 opacity-75 hover:opacity-100 hover:border-zinc-600'
            : 'border-zinc-900 hover:border-zinc-600 hover:shadow-2xl hover:shadow-zinc-950/80'
        }`}
      >
        {/* Visual Image Container with Marble Texture Backdrop */}
        <div className="relative aspect-[3/4] bg-neutral-950 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover object-center transition-all duration-700 ${
              isSoldOut
                ? 'opacity-60 contrast-90'
                : 'group-hover:scale-106 group-hover:brightness-105'
            }`}
          />

          {/* Subtle Ambient Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity" />

          {/* Category Pill Tag matching Screenshot 3: T SHIRTS */}
          <div className="absolute top-2.5 sm:top-3 left-2.5 sm:left-3 flex flex-col gap-1 z-10">
            <div className="bg-black/95 border border-slate-600/80 text-slate-100 px-2 sm:px-2.5 py-0.5 sm:py-1 font-luxury font-bold text-[9px] sm:text-[10px] uppercase tracking-[0.2em] shadow-md backdrop-blur-xs">
              <span>{categoryBadgeText}</span>
            </div>
            {hasDiscount && (
              <div className="bg-white text-black px-1.5 py-0.5 font-mono-num font-extrabold text-[8px] sm:text-[9px] uppercase tracking-wider self-start shadow-sm">
                <span>{product.discount_percentage}% OFF</span>
              </div>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-2.5 sm:top-3 right-2.5 sm:right-3 z-10 w-8 h-8 rounded-none bg-black/90 backdrop-blur-xs text-slate-200 flex items-center justify-center transition-all hover:bg-white hover:text-black cursor-pointer border border-slate-700 hover:border-white shadow-xs"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-300'
              }`}
            />
          </button>

          {/* Quick Action Overlay on Desktop Hover */}
          <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/95 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex flex-col gap-2 z-20">
            {isSoldOut ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsWaitlistOpen(true);
                }}
                className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-slate-200 hover:text-white text-xs font-mono-num uppercase tracking-wider flex items-center justify-center gap-1.5 border border-slate-600/60 cursor-pointer transition-colors shadow-xs"
              >
                <Bell className="w-3.5 h-3.5 text-slate-300" />
                <span>RESTOCK ALERT</span>
              </button>
            ) : !showQuickSizes ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowQuickSizes(true);
                }}
                className="w-full py-2.5 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>QUICK ADD TO BAG</span>
              </button>
            ) : (
              <div className="bg-zinc-950 border border-zinc-700 p-2.5 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="text-[10px] uppercase font-mono-num text-zinc-300 font-bold">SELECT SIZE:</span>
                  <button
                    onClick={() => setShowQuickSizes(false)}
                    className="text-[10px] text-zinc-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                <div className="flex flex-wrap gap-1">
                  {product.sizes.map((sz) => {
                    const inStock = (product.size_stock?.[sz] ?? 0) > 0;
                    return (
                      <button
                        key={sz}
                        onClick={(e) => handleQuickAdd(sz, e)}
                        title={inStock ? `Add Size ${sz}` : `Size ${sz} is Out of Stock - Join Waitlist`}
                        className={`flex-1 min-w-[32px] py-1 text-[11px] font-mono-num border transition-all ${
                          !inStock
                            ? 'border-zinc-800 bg-zinc-950/60 text-zinc-600 line-through cursor-pointer hover:border-amber-600 hover:text-amber-400'
                            : selectedQuickSize === sz
                            ? 'border-white bg-white text-black font-bold'
                            : 'border-zinc-700 hover:border-white hover:bg-white hover:text-black text-white'
                        }`}
                      >
                        {selectedQuickSize === sz ? <Check className="w-3 h-3 mx-auto" /> : sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Card Details: Dark Luxury Brutalist Layout with Metallic Silver Accents */}
        <div className="p-3 sm:p-4 flex flex-col justify-between flex-1 gap-2 bg-black border-t border-slate-900/90">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-brutal text-sm sm:text-base lg:text-lg font-black tracking-wide text-white uppercase truncate group-hover:text-silver-metallic transition-all">
              {product.name}
            </h3>
            <span className="font-brutal text-sm sm:text-base lg:text-lg font-black text-silver-glow tracking-tight shrink-0">
              {formatPrice(product.price)}
            </span>
          </div>

          <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-luxury text-slate-400 pt-0.5">
            <span className="truncate tracking-wider">{product.fabric}</span>
            {hasDiscount && (
              <span className="line-through text-slate-600 text-[10px] font-mono-num">
                {formatPrice(product.original_price || product.price * 1.5)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Restock Notification Modal */}
      <RestockWaitlistModal
        product={product}
        selectedSize={waitlistSize}
        isOpen={isWaitlistOpen}
        onClose={() => setIsWaitlistOpen(false)}
      />
    </>
  );
};
