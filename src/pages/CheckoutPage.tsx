import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Check, CreditCard, Lock, Sparkles, AlertCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    appliedPromo,
    user,
    createOrder,
    navigateTo,
    showToast,
  } = useShop();

  const [contactEmail, setContactEmail] = useState(user?.email || 'j.vane@noir-archive.studio');
  const [shippingName, setShippingName] = useState(user?.name || 'Julian Vane');
  const [addressLine, setAddressLine] = useState(user?.shippingAddress.address1 || '483 Broadway, Floor 4');
  const [city, setCity] = useState(user?.shippingAddress.city || 'New York, NY');
  const [postal, setPostal] = useState(user?.shippingAddress.postalCode || '10013');
  const [country, setCountry] = useState(user?.shippingAddress.country || 'United States');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('express');
  const [paymentOption, setPaymentOption] = useState<'card' | 'applepay' | 'klarna'>('card');

  // If cart is empty, redirect to shop
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md border border-zinc-900 p-8 bg-zinc-950">
          <h2 className="font-display text-xl font-bold uppercase text-white">
            YOUR BAG IS EMPTY
          </h2>
          <p className="text-xs font-mono-num text-zinc-400">
            You must have at least one piece in your bag to initiate the checkout process.
          </p>
          <button
            onClick={() => navigateTo('shop')}
            className="px-6 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            DISCOVER THE COLLECTION
          </button>
        </div>
      </div>
    );
  }

  const FREE_SHIPPING_THRESHOLD = 250;
  const discountAmount = appliedPromo ? (cartSubtotal * appliedPromo.discountPercent) / 100 : 0;
  
  const baseShippingFee = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 25;
  const shippingFee = shippingMethod === 'express' ? (baseShippingFee === 0 ? 0 : 35) : baseShippingFee;
  
  const finalTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const handleFillDemoAddress = () => {
    setShippingName('Julian Vane');
    setContactEmail('j.vane@noir-archive.studio');
    setAddressLine('483 Broadway, Floor 4');
    setCity('New York, NY');
    setPostal('10013');
    setCountry('United States');
    showToast('Demo Address Loaded', 'Sample Manhattan concierge address filled.');
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const newOrder = createOrder({
      items: cart,
      subtotal: cartSubtotal,
      shippingFee,
      discount: discountAmount,
      total: finalTotal,
      status: 'Preparing Shipment',
      shippingMethod: shippingMethod === 'express' ? 'Complimentary Priority Express Courier' : 'Standard Armored Courier',
      trackingNumber: `DHL-EX-${Math.floor(100000000 + Math.random() * 900000000)}`,
      shippingAddress: {
        name: shippingName,
        address: addressLine,
        city,
        postal,
        country,
      },
    });

    showToast('Order Confirmed', `Consignment #${newOrder.orderNumber} successfully registered.`);
    navigateTo('orders');
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Top Header */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-mono-num text-zinc-400">
          <button
            onClick={() => navigateTo('cart')}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO BAG</span>
          </button>
          <div className="flex items-center gap-2 text-zinc-500 uppercase">
            <Lock className="w-3.5 h-3.5" />
            <span>ENCRYPTED 256-BIT CONSIGNMENT TERMINAL</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <form onSubmit={handleCompleteOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Checkout Fields */}
          <div className="lg:col-span-7 space-y-10">
            {/* Simulation Banner Notice */}
            <div className="p-4 bg-zinc-900/80 border border-zinc-700 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-zinc-300 shrink-0 mt-0.5" />
              <div className="text-xs font-mono-num">
                <p className="text-white font-bold">PREVIEW PROTOTYPE MODE ACTIVE</p>
                <p className="text-zinc-400 mt-0.5">
                  Real payment gateway is intentionally disabled per design requirements. 
                  Submitting will record a simulated consignment in your customer order history.
                </p>
                <button
                  type="button"
                  onClick={handleFillDemoAddress}
                  className="mt-2 text-white underline underline-offset-4 hover:text-zinc-300 font-semibold cursor-pointer"
                >
                  Click to pre-fill sample delivery credentials
                </button>
              </div>
            </div>

            {/* Step 1: Contact Information */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  01. CLIENT CONTACT INFORMATION
                </h3>
                {user ? (
                  <span className="text-xs font-mono-num text-emerald-400">
                    LOGGED IN AS {user.name}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigateTo('login')}
                    className="text-xs font-mono-num text-zinc-400 hover:text-white underline cursor-pointer"
                  >
                    SIGN IN FOR SAVED ADDRESSES
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                  EMAIL FOR SHIPMENT TRACKING & NOTIFICATIONS
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="CLIENT@DOMAIN.COM"
                  className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                />
              </div>
            </div>

            {/* Step 2: Shipping Address */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  02. CONSIGNMENT DESTINATION
                </h3>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                    RECIPIENT FULL NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingName}
                    onChange={(e) => setShippingName(e.target.value)}
                    placeholder="JULIAN VANE"
                    className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                    STREET ADDRESS & APARTMENT / SUITE
                  </label>
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    placeholder="483 BROADWAY, FLOOR 4"
                    className="w-full bg-zinc-950 border border-zinc-800 px-4 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5 sm:col-span-1">
                    <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                      CITY
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="NEW YORK"
                      className="w-full bg-zinc-950 border border-zinc-800 px-3 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-1">
                    <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                      POSTAL / ZIP
                    </label>
                    <input
                      type="text"
                      required
                      value={postal}
                      onChange={(e) => setPostal(e.target.value)}
                      placeholder="10013"
                      className="w-full bg-zinc-950 border border-zinc-800 px-3 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-1">
                    <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                      COUNTRY
                    </label>
                    <input
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="UNITED STATES"
                      className="w-full bg-zinc-950 border border-zinc-800 px-3 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Shipping Method */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white pb-2 border-b border-zinc-900">
                03. DISPATCH METHOD
              </h3>

              <div className="space-y-2">
                <label
                  onClick={() => setShippingMethod('express')}
                  className={`p-4 border flex items-center justify-between cursor-pointer transition-colors ${
                    shippingMethod === 'express'
                      ? 'border-white bg-zinc-900/70 text-white'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === 'express' ? 'border-white' : 'border-zinc-700'}`}>
                      {shippingMethod === 'express' && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <div>
                      <span className="text-xs font-mono-num font-bold uppercase block text-white">
                        DHL GLOBAL EXPRESS COURIER (2-3 DAYS)
                      </span>
                      <span className="text-[11px] font-mono-num text-zinc-500">
                        Insured & signature delivery with realtime GPS tracking.
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono-num font-bold">
                    {baseShippingFee === 0 ? 'COMPLIMENTARY' : '$35'}
                  </span>
                </label>

                <label
                  onClick={() => setShippingMethod('standard')}
                  className={`p-4 border flex items-center justify-between cursor-pointer transition-colors ${
                    shippingMethod === 'standard'
                      ? 'border-white bg-zinc-900/70 text-white'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === 'standard' ? 'border-white' : 'border-zinc-700'}`}>
                      {shippingMethod === 'standard' && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <div>
                      <span className="text-xs font-mono-num font-bold uppercase block text-white">
                        STANDARD ARMORED GROUND (5-7 DAYS)
                      </span>
                      <span className="text-[11px] font-mono-num text-zinc-500">
                        Dispatched in sealed matte black archival packaging.
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono-num font-bold">
                    {baseShippingFee === 0 ? 'COMPLIMENTARY' : '$25'}
                  </span>
                </label>
              </div>
            </div>

            {/* Step 4: Payment Simulation */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white pb-2 border-b border-zinc-900">
                04. SELECT PAYMENT METHOD (SIMULATION)
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentOption('card')}
                  className={`p-3 text-xs font-mono-num uppercase border text-center transition-colors cursor-pointer ${
                    paymentOption === 'card'
                      ? 'border-white bg-white text-black font-bold'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                  }`}
                >
                  CREDIT CARD
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentOption('applepay')}
                  className={`p-3 text-xs font-mono-num uppercase border text-center transition-colors cursor-pointer ${
                    paymentOption === 'applepay'
                      ? 'border-white bg-white text-black font-bold'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                  }`}
                >
                  APPLE PAY
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentOption('klarna')}
                  className={`p-3 text-xs font-mono-num uppercase border text-center transition-colors cursor-pointer ${
                    paymentOption === 'klarna'
                      ? 'border-white bg-white text-black font-bold'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white'
                  }`}
                >
                  KLARNA
                </button>
              </div>

              <div className="p-4 bg-zinc-950 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono-num text-zinc-400">
                  <span>CARD ENCRYPTION</span>
                  <span className="text-emerald-400">● READY FOR SIMULATED TRANSACTION</span>
                </div>
                <div className="p-3 bg-zinc-900 border border-zinc-800 text-xs font-mono-num text-zinc-400 flex items-center justify-between">
                  <span>TEST CARD: •••• •••• •••• 4242</span>
                  <span>EXP: 12/28</span>
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
              >
                <span>COMPLETE TEST ORDER (${finalTotal})</span>
              </button>
              <p className="text-[11px] font-mono-num text-zinc-500 text-center mt-2">
                By submitting this order, you simulate consignment registration in THE DRIP OFF vault.
              </p>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-6 sticky top-28">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-3">
                ORDER REVIEW ({cart.length} PIECES)
              </h3>

              {/* Items preview */}
              <div className="divide-y divide-zinc-900 max-h-72 overflow-y-auto pr-1 space-y-3">
                {cart.map((item) => (
                  <div key={item.id} className="pt-3 first:pt-0 flex items-center gap-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-14 h-16 object-cover bg-zinc-900 border border-zinc-800 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-white truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] font-mono-num text-zinc-400 mt-0.5">
                        SIZE: {item.size} · QTY: {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-mono-num font-bold text-white shrink-0">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Calculation */}
              <div className="space-y-2 text-xs font-mono-num pt-4 border-t border-zinc-900">
                <div className="flex justify-between text-zinc-400">
                  <span>SUBTOTAL</span>
                  <span className="text-white">${cartSubtotal}</span>
                </div>
                {appliedPromo && (
                  <div className="flex justify-between text-emerald-400">
                    <span>VIP PRIVILEGE ({appliedPromo.code})</span>
                    <span>-${discountAmount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-400">
                  <span>SHIPPING METHOD</span>
                  <span className="text-white">
                    {shippingFee === 0 ? 'COMPLIMENTARY' : `$${shippingFee}`}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>TAXES & DUTIES</span>
                  <span className="text-white">INCLUDED</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-4 border-t border-zinc-900">
                  <span>ESTIMATED TOTAL</span>
                  <span className="text-lg font-mono-num">${finalTotal}</span>
                </div>
              </div>

              <div className="p-3 bg-zinc-900/50 border border-zinc-900 flex items-center gap-2 text-[11px] font-mono-num text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-zinc-300 shrink-0" />
                <span>30-Day Archive Guarantee & Tracking Included</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
