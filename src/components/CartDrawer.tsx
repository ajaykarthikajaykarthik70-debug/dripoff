import React, { useState } from 'react';
import { X, Trash2, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartTotalCount,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    navigateTo,
  } = useShop();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isCartDrawerOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 250;
  const progressToFreeShipping = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  const discountAmount = appliedPromo ? (cartSubtotal * appliedPromo.discountPercent) / 100 : 0;
  const shippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 25;
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput) return;
    const res = applyPromoCode(promoInput);
    if (!res.success) {
      setPromoError(res.message);
    } else {
      setPromoError('');
      setPromoInput('');
    }
  };

  const handleProceedCheckout = () => {
    setIsCartDrawerOpen(false);
    navigateTo('checkout');
  };

  const handleViewFullBag = () => {
    setIsCartDrawerOpen(false);
    navigateTo('cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <aside aria-label="Shopping bag drawer" className="w-screen max-w-md bg-zinc-950 border-l border-zinc-900 text-white flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-base font-bold uppercase tracking-widest">
                SHOPPING BAG
              </h2>
              <span className="text-xs font-mono-num text-zinc-400 bg-zinc-900 px-2 py-0.5 border border-zinc-800">
                {cartTotalCount} {cartTotalCount === 1 ? 'ITEM' : 'ITEMS'}
              </span>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              aria-label="Close bag drawer"
              className="p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3 bg-zinc-900/60 border-b border-zinc-900 text-xs font-mono-num">
            {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
              <p className="text-emerald-400 flex items-center gap-2">
                <span>✓</span> COMPLIMENTARY EXPRESS SHIPPING UNLOCKED
              </p>
            ) : (
              <p className="text-zinc-300">
                ADD <span className="text-white font-bold">${remainingForFreeShipping}</span> FOR COMPLIMENTARY EXPRESS DISPATCH
              </p>
            )}
            <div className="w-full bg-zinc-800 h-1 mt-2">
              <div
                className="bg-white h-1 transition-all duration-300"
                style={{ width: `${progressToFreeShipping}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 divide-y divide-zinc-900">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <p className="text-sm font-mono-num text-zinc-500 uppercase tracking-widest">
                  YOUR BAG IS CURRENTLY EMPTY
                </p>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigateTo('shop');
                  }}
                  className="px-6 py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  DISCOVER THE ARCHIVE
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="pt-6 first:pt-0 flex gap-4">
                  {/* Thumbnail */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover bg-zinc-900 border border-zinc-800 shrink-0"
                  />

                  {/* Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-xs font-semibold text-white tracking-wide">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] font-mono-num text-zinc-400 mt-1 space-x-2">
                        <span>SIZE: {item.size}</span>
                        <span>·</span>
                        <span>{item.color}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-zinc-800">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-8 text-center text-xs font-mono-num font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-mono-num font-bold text-white">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-zinc-900 bg-zinc-950 space-y-4">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="PROMO CODE (e.g. DRIP10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-zinc-500 uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-mono-num uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    APPLY
                  </button>
                </div>
                {appliedPromo && (
                  <div className="flex items-center justify-between text-xs text-emerald-400 font-mono-num">
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" /> {appliedPromo.code} (-{appliedPromo.discountPercent}%)
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="text-zinc-400 hover:text-white underline text-[11px]"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {promoError && (
                  <p className="text-[11px] text-red-400 font-mono-num">{promoError}</p>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs font-mono-num pt-2 border-t border-zinc-900">
                <div className="flex justify-between text-zinc-400">
                  <span>SUBTOTAL</span>
                  <span className="text-white">${cartSubtotal}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-emerald-400">
                    <span>VIP PRIVILEGE</span>
                    <span>-${discountAmount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>DISPATCH</span>
                  <span className="text-white">
                    {shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-900">
                  <span>ESTIMATED TOTAL</span>
                  <span className="text-base">${finalTotal}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleProceedCheckout}
                  className="w-full py-3.5 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <span>CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleViewFullBag}
                  className="w-full py-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer border border-zinc-800"
                >
                  VIEW FULL BAG
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 font-mono-num uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SECURE MONOCHROME CHECKOUT · FREE 30-DAY RETURNS</span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
