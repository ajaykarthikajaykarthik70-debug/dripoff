import React from 'react';
import { ArrowLeft, Trash2, ShoppingBag, Share2, Heart, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const WishlistPage: React.FC = () => {
  const { wishlist, removeFromWishlist, addToCart, navigateTo, showToast } = useShop();

  const handleShareWishlist = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Wishlist Link Copied', 'Your saved archive link is ready to share.');
  };

  const handleMoveAllToBag = () => {
    wishlist.forEach((item) => {
      addToCart(item, item.sizes[0] || 'M', item.colors[0]?.name || 'Standard', 1);
    });
    showToast('All Items Added to Bag', `${wishlist.length} pieces moved to shopping bag.`);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-1.5 text-xs font-mono-num text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>CONTINUE BROWSING CATALOG</span>
          </button>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                SAVED ARCHIVE // WISHLIST
              </h1>
              <p className="text-xs font-mono-num text-zinc-400 mt-1">
                {wishlist.length} {wishlist.length === 1 ? 'PIECE' : 'PIECES'} CURATED IN YOUR PERSONAL VAULT
              </p>
            </div>

            {wishlist.length > 0 && (
              <div className="flex items-center gap-3">
                <button
                  onClick={handleShareWishlist}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono-num text-zinc-300 hover:text-white border border-zinc-800 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>SHARE ARCHIVE</span>
                </button>
                <button
                  onClick={handleMoveAllToBag}
                  className="px-5 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-bold font-mono-num uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>MOVE ALL TO BAG</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {wishlist.length === 0 ? (
          <div className="border border-zinc-900 p-16 text-center space-y-4 max-w-xl mx-auto">
            <Heart className="w-8 h-8 text-zinc-600 mx-auto" />
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white">
              YOUR WISHLIST ARCHIVE IS EMPTY
            </h2>
            <p className="text-xs font-mono-num text-zinc-400">
              Save your favorite silhouettes and limited edition drops to track sizing availability and restocks.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              BROWSE PIECES
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="bg-zinc-950 border border-zinc-900 group flex flex-col justify-between overflow-hidden"
              >
                <div
                  className="relative aspect-[3/4] bg-zinc-900 overflow-hidden cursor-pointer"
                  onClick={() => navigateTo('product-details', { productId: item.id })}
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromWishlist(item.id);
                    }}
                    aria-label="Remove from wishlist"
                    className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-rose-950/80 hover:text-rose-400 backdrop-blur-xs text-zinc-400 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono-num uppercase text-zinc-400 font-semibold block">
                      {item.category_name} · {item.fit}
                    </span>
                    <h3
                      onClick={() => navigateTo('product-details', { productId: item.id })}
                      className="font-display text-sm font-bold text-white hover:text-zinc-300 cursor-pointer transition-colors mt-0.5 line-clamp-1"
                    >
                      {item.name}
                    </h3>
                    <div className="text-sm font-mono-num font-bold text-white mt-1">
                      ${item.price}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-zinc-900">
                    <button
                      onClick={() => addToCart(item, item.sizes[0] || 'M', item.colors[0]?.name || 'Standard', 1)}
                      className="w-full py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ADD TO BAG (SIZE {item.sizes[0] || 'M'})</span>
                    </button>

                    <button
                      onClick={() => navigateTo('product-details', { productId: item.id })}
                      className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-mono-num uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>VIEW FULL SPECS</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
