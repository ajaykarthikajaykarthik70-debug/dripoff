import React, { useState } from 'react';
import { ArrowLeft, Trash2, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CartPage: React.FC = () => {
  const {
    cart,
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

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <button
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-1.5 text-xs font-mono-num text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>CONTINUE BROWSING ARCHIVE</span>
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            YOUR SHOPPING BAG
          </h1>
          <p className="text-xs font-mono-num text-zinc-400">
            {cartTotalCount} {cartTotalCount === 1 ? 'PIECE' : 'PIECES'} RESERVED FOR YOUR CONSIGNMENT
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {cart.length === 0 ? (
          <div className="border border-zinc-900 p-16 text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-mono-num uppercase tracking-widest text-zinc-500 block">
              EMPTY RESERVATION
            </span>
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
              YOUR BAG IS CURRENTLY UNALLOCATED
            </h2>
            <p className="text-xs font-mono-num text-zinc-400 max-w-md mx-auto">
              Pieces in limited runs sell out rapidly. Explore the latest drop to claim your garments.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="px-8 py-3.5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              EXPLORE THE NEW DROP
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Meter */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 text-xs font-mono-num">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-300">
                    {cartSubtotal >= FREE_SHIPPING_THRESHOLD ? (
                      <span className="text-emerald-400">✓ COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING UNLOCKED</span>
                    ) : (
                      <>ADD <strong className="text-white">${remainingForFreeShipping}</strong> MORE FOR COMPLIMENTARY EXPRESS</>
                    )}
                  </span>
                  <span className="text-zinc-500">{progressToFreeShipping.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 mt-2.5 overflow-hidden rounded-full">
                  <div
                    className="bg-gradient-to-r from-zinc-500 via-zinc-300 to-zinc-400 h-1.5 transition-all duration-500 shadow-sm shadow-zinc-500/30"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>

              {/* Items Table / Cards */}
              <div className="border border-zinc-900 divide-y divide-zinc-900">
                {cart.map((item) => (
                  <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-6 bg-zinc-950">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-28 h-36 object-cover bg-zinc-900 border border-zinc-800 shrink-0 cursor-pointer"
                      onClick={() => navigateTo('product-details', { productId: item.product.id })}
                    />

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[10px] font-mono-num uppercase text-zinc-500">
                              {item.product.category_name} · {item.product.sku}
                            </span>
                            <h3
                              onClick={() => navigateTo('product-details', { productId: item.product.id })}
                              className="font-display text-base font-bold text-white hover:text-zinc-300 cursor-pointer transition-colors"
                            >
                              {item.product.name}
                            </h3>
                          </div>
                          <span className="text-base font-mono-num font-bold text-white">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>

                        <div className="text-xs font-mono-num text-zinc-400 pt-1 space-x-3">
                          <span>PROPORTION: <strong className="text-zinc-200">{item.size}</strong></span>
                          <span>·</span>
                          <span>TONE: <strong className="text-zinc-200">{item.color}</strong></span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-zinc-900/80 mt-4">
                        {/* Stepper */}
                        <div className="flex items-center border border-zinc-800">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
                          >
                            -
                          </button>
                          <span className="w-10 text-center text-xs font-mono-num font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 text-xs text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs font-mono-num text-zinc-500 hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>REMOVE</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Box */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-3">
                  CONSIGNMENT SUMMARY
                </h3>

                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="PROMO CODE (e.g. DRIP10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      className="flex-1 bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden uppercase"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-mono-num uppercase tracking-wider transition-colors cursor-pointer"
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

                {/* Breakdown */}
                <div className="space-y-2.5 text-xs font-mono-num pt-4 border-t border-zinc-900">
                  <div className="flex justify-between text-zinc-400">
                    <span>SUBTOTAL</span>
                    <span className="text-white">${cartSubtotal}</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-400">
                      <span>PROMOTIONAL PRIVILEGE</span>
                      <span>-${discountAmount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-zinc-400">
                    <span>WORLDWIDE EXPRESS DISPATCH</span>
                    <span className="text-white">
                      {shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-zinc-400">
                    <span>ESTIMATED IMPORT DUTIES & TAX</span>
                    <span className="text-white">INCLUDED</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-white pt-4 border-t border-zinc-900">
                    <span>FINAL TOTAL</span>
                    <span className="text-lg font-mono-num">${finalTotal}</span>
                  </div>
                </div>

                {/* Checkout CTA */}
                <button
                  onClick={() => navigateTo('checkout')}
                  className="w-full py-4 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <span>PROCEED TO SECURE CHECKOUT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 font-mono-num uppercase tracking-wider text-center pt-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>ARMORED PACKAGING · 30-DAY HASSLE-FREE RETURNS</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
