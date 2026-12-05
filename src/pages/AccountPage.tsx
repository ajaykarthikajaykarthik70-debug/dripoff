import React, { useState } from 'react';
import { User, MapPin, Package, Heart, LogOut, Check, Edit2, Shield, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const AccountPage: React.FC = () => {
  const { user, logoutUser, updateUserProfile, orders, wishlist, navigateTo } = useShop();

  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [address1, setAddress1] = useState(user?.shippingAddress.address1 || '483 Broadway, Floor 4');
  const [city, setCity] = useState(user?.shippingAddress.city || 'New York, NY');
  const [postal, setPostal] = useState(user?.shippingAddress.postalCode || '10013');
  const [country, setCountry] = useState(user?.shippingAddress.country || 'United States');
  const [sizingPref, setSizingPref] = useState(user?.sizingPreference || 'Large / Boxy Cut');

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md border border-zinc-900 p-8 bg-zinc-950">
          <h2 className="font-display text-xl font-bold uppercase text-white">
            CLIENT SESSION INACTIVE
          </h2>
          <p className="text-xs font-mono-num text-zinc-400">
            Please authenticate to access your personal vault, saved consignments, and bespoke sizing parameters.
          </p>
          <button
            onClick={() => navigateTo('login')}
            className="px-6 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer"
          >
            SIGN IN TO ACCOUNT
          </button>
        </div>
      </div>
    );
  }

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      shippingAddress: {
        address1,
        city,
        postalCode: postal,
        country,
      },
      sizingPreference: sizingPref,
    });
    setIsEditingAddress(false);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header Banner */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono-num text-zinc-400 uppercase tracking-widest">
              <span>HOUSE CLIENT PROFILE</span>
              <span>·</span>
              <span className="text-emerald-400 font-bold">{user.tier}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
              {user.name}
            </h1>
            <p className="text-xs font-mono-num text-zinc-500">
              CLIENT SINCE {user.memberSince.toUpperCase()} · {user.email}
            </p>
          </div>

          <button
            onClick={() => {
              logoutUser();
              navigateTo('home');
            }}
            className="self-start sm:self-auto px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono-num text-zinc-400 hover:text-white border border-zinc-800 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>DISCONNECT SESSION</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div
            onClick={() => navigateTo('orders')}
            className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-colors cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between text-zinc-500">
              <span className="text-[10px] font-mono-num uppercase tracking-wider">TOTAL CONSIGNMENTS</span>
              <Package className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="font-mono-num text-3xl font-bold text-white">
              {orders.length}
            </div>
            <span className="text-[11px] font-mono-num text-zinc-400 block hover:text-white underline">
              View order history & tracking →
            </span>
          </div>

          <div
            onClick={() => navigateTo('wishlist')}
            className="p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-700 transition-colors cursor-pointer space-y-2"
          >
            <div className="flex items-center justify-between text-zinc-500">
              <span className="text-[10px] font-mono-num uppercase tracking-wider">SAVED VAULT PIECES</span>
              <Heart className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="font-mono-num text-3xl font-bold text-white">
              {wishlist.length}
            </div>
            <span className="text-[11px] font-mono-num text-zinc-400 block hover:text-white underline">
              Manage saved wishlist archive →
            </span>
          </div>

          <div className="p-6 bg-zinc-950 border border-zinc-900 space-y-2">
            <div className="flex items-center justify-between text-zinc-500">
              <span className="text-[10px] font-mono-num uppercase tracking-wider">NOIR CLUB CREDITS</span>
              <Sparkles className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="font-mono-num text-3xl font-bold text-white">
              $150
            </div>
            <span className="text-[11px] font-mono-num text-zinc-500 block">
              Applicable toward upcoming Drop 08
            </span>
          </div>
        </div>

        {/* Client Address & Sizing Specification Block */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Shipping Coordinates */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  PRIMARY CONSIGNMENT ADDRESS
                </h3>
              </div>
              {!isEditingAddress && (
                <button
                  onClick={() => setIsEditingAddress(true)}
                  className="text-xs font-mono-num text-zinc-400 hover:text-white underline flex items-center gap-1 cursor-pointer"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>EDIT</span>
                </button>
              )}
            </div>

            {!isEditingAddress ? (
              <div className="space-y-1.5 text-xs font-mono-num text-zinc-300 leading-relaxed">
                <p className="font-bold text-white">{user.name}</p>
                <p>{user.shippingAddress.address1}</p>
                <p>{user.shippingAddress.city}, {user.shippingAddress.postalCode}</p>
                <p>{user.shippingAddress.country}</p>
                <p className="text-zinc-500 pt-2">TEL: {user.phone}</p>
              </div>
            ) : (
              <form onSubmit={handleSaveAddress} className="space-y-3 text-xs font-mono-num">
                <input
                  type="text"
                  value={address1}
                  onChange={(e) => setAddress1(e.target.value)}
                  placeholder="ADDRESS"
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 text-white uppercase focus:outline-hidden"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="CITY"
                    className="bg-zinc-900 border border-zinc-800 p-2.5 text-white uppercase focus:outline-hidden"
                  />
                  <input
                    type="text"
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                    placeholder="POSTAL"
                    className="bg-zinc-900 border border-zinc-800 p-2.5 text-white uppercase focus:outline-hidden"
                  />
                </div>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="COUNTRY"
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 text-white uppercase focus:outline-hidden"
                />

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingAddress(false)}
                    className="flex-1 py-2 bg-zinc-900 text-zinc-300 hover:text-white uppercase"
                  >
                    CANCEL
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-white text-black font-bold uppercase hover:bg-zinc-200"
                  >
                    SAVE ADDRESS
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Sizing & Tailoring Profile */}
          <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-900">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-zinc-400" />
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  BESPOKE SIZING PARAMETERS
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs font-mono-num text-zinc-300 leading-relaxed">
              <div>
                <span className="text-zinc-500 uppercase block text-[10px]">CURRENT PROPORTION PROFILE:</span>
                <span className="text-sm font-bold text-white block mt-0.5">{user.sizingPreference}</span>
              </div>
              <p className="text-zinc-400">
                Your silhouette preference is automatically factored into sizing suggestions 
                across outerwear and technical trousers.
              </p>
              <div className="pt-2 text-zinc-500">
                <span>CONCIERGE TAILORING CODE: </span>
                <span className="text-zinc-300 font-bold">#TDO-VANE-NYC</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-zinc-900">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
              RECENT CONSIGNMENTS ({orders.length})
            </h3>
            <button
              onClick={() => navigateTo('orders')}
              className="text-xs font-mono-num text-zinc-400 hover:text-white underline cursor-pointer"
            >
              VIEW ALL IN ORDER HISTORY →
            </button>
          </div>

          {orders.slice(0, 2).map((ord) => (
            <div key={ord.id} className="p-5 bg-zinc-950 border border-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono-num font-bold text-white">{ord.orderNumber}</span>
                  <span className="text-[10px] font-mono-num uppercase px-2 py-0.5 bg-zinc-900 text-zinc-300 border border-zinc-800">
                    {ord.status}
                  </span>
                </div>
                <p className="text-xs font-mono-num text-zinc-400">
                  {ord.date} · {ord.items.length} PIECES · TOTAL: ${ord.total}
                </p>
              </div>

              <button
                onClick={() => navigateTo('orders')}
                className="self-start sm:self-auto px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono-num text-zinc-300 hover:text-white border border-zinc-800 transition-colors cursor-pointer"
              >
                VIEW CONSIGNMENT RECEIPT
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
