import React, { useState } from 'react';
import { Package, Truck, ArrowLeft, CheckCircle2, Clock, FileText, X, RotateCcw, ExternalLink } from 'lucide-react';
import { useShop, OrderRecord } from '../context/ShopContext';

export const OrderHistoryPage: React.FC = () => {
  const { orders, navigateTo, addToCart, showToast } = useShop();
  const [selectedReceipt, setSelectedReceipt] = useState<OrderRecord | null>(null);

  const handleReorder = (item: OrderRecord['items'][0]) => {
    addToCart(item.product, item.size, item.color, 1);
    showToast('Piece Re-added to Bag', `${item.product.name} (Size ${item.size})`);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <button
            onClick={() => navigateTo('account')}
            className="inline-flex items-center gap-1.5 text-xs font-mono-num text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO ACCOUNT PROFILE</span>
          </button>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
                CONSIGNMENT HISTORY & TRACKING
              </h1>
              <p className="text-xs font-mono-num text-zinc-400 mt-1">
                MONITOR LOGISTICS, COURIER TRACKING, AND ARCHIVAL RECEIPTS
              </p>
            </div>
            <button
              onClick={() => navigateTo('shop')}
              className="px-5 py-2.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold font-mono-num uppercase tracking-wider self-start sm:self-auto transition-colors cursor-pointer"
            >
              BROWSE NEW DROPS
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {orders.length === 0 ? (
          <div className="border border-zinc-900 p-16 text-center space-y-4 max-w-xl mx-auto">
            <Package className="w-8 h-8 text-zinc-600 mx-auto" />
            <h2 className="font-display text-xl font-bold uppercase tracking-wide text-white">
              NO CONSIGNMENTS RECORDED YET
            </h2>
            <p className="text-xs font-mono-num text-zinc-400">
              Your registered order history will populate here once you acquire pieces from our drops.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="px-8 py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
            >
              DISCOVER DROP 07
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-zinc-950 border border-zinc-900 overflow-hidden space-y-6"
              >
                {/* Order Top Bar */}
                <div className="p-6 bg-zinc-900/40 border-b border-zinc-900 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-num">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-white text-sm">
                        ORDER {order.orderNumber}
                      </span>
                      <span className="px-2.5 py-0.5 bg-zinc-800 text-zinc-200 border border-zinc-700 text-[11px] uppercase">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-zinc-500">
                      DISPATCH DATE: {order.date} · METHOD: {order.shippingMethod}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setSelectedReceipt(order)}
                      className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>VIEW RECEIPT</span>
                    </button>
                    <div className="text-right">
                      <span className="text-[10px] text-zinc-500 uppercase block">CONSIGNMENT TOTAL</span>
                      <span className="text-sm font-bold text-white">${order.total}</span>
                    </div>
                  </div>
                </div>

                {/* Logistics Tracking Strip */}
                <div className="px-6 py-3 bg-zinc-950 border-b border-zinc-900 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-num">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Truck className="w-4 h-4 text-zinc-400" />
                    <span>TRACKING ID: <strong className="text-white">{order.trackingNumber}</strong></span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="text-emerald-400">● LIVE CARRIER GPS ACTIVE</span>
                    <span className="text-zinc-600">|</span>
                    <span className="text-zinc-400">DESTINATION: {order.shippingAddress.city}, {order.shippingAddress.country}</span>
                  </div>
                </div>

                {/* Items in this Order */}
                <div className="p-6 divide-y divide-zinc-900">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-16 h-20 object-cover bg-zinc-900 border border-zinc-800 shrink-0 cursor-pointer"
                          onClick={() => navigateTo('product-details', { productId: item.product.id })}
                        />
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono-num uppercase text-zinc-500">
                            {item.product.category_name}
                          </span>
                          <h4
                            onClick={() => navigateTo('product-details', { productId: item.product.id })}
                            className="text-xs font-semibold text-white hover:text-zinc-300 cursor-pointer transition-colors"
                          >
                            {item.product.name}
                          </h4>
                          <p className="text-[11px] font-mono-num text-zinc-400">
                            SIZE: {item.size} · TONE: {item.color} · QTY: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-auto">
                        <span className="text-xs font-mono-num font-bold text-white">
                          ${item.product.price * item.quantity}
                        </span>
                        <button
                          onClick={() => handleReorder(item)}
                          className="px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-xs font-mono-num text-zinc-300 hover:text-white border border-zinc-800 flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>RE-ORDER</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* View Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-zinc-950 border border-zinc-800 p-8 max-w-lg w-full space-y-6 text-white shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <div>
                <span className="font-display text-sm font-bold uppercase tracking-widest block">
                  THE DRIP OFF // OFFICIAL RECEIPT
                </span>
                <span className="text-[10px] font-mono-num text-zinc-500">
                  INVOICE #{selectedReceipt.orderNumber}
                </span>
              </div>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 text-xs font-mono-num text-zinc-400">
              <div className="flex justify-between">
                <span>CONSIGNMENT DATE:</span>
                <span className="text-white">{selectedReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span>CLIENT NAME:</span>
                <span className="text-white">{selectedReceipt.shippingAddress.name}</span>
              </div>
              <div className="flex justify-between">
                <span>SHIPPING DESTINATION:</span>
                <span className="text-white text-right">
                  {selectedReceipt.shippingAddress.address}, {selectedReceipt.shippingAddress.city}
                </span>
              </div>
            </div>

            {/* Receipt Table */}
            <div className="border-t border-b border-zinc-800 py-3 space-y-2 text-xs font-mono-num">
              {selectedReceipt.items.map((it) => (
                <div key={it.id} className="flex justify-between">
                  <span className="text-zinc-300 truncate max-w-[240px]">
                    {it.quantity}x {it.product.name} ({it.size})
                  </span>
                  <span className="text-white">${it.product.price * it.quantity}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-1.5 text-xs font-mono-num">
              <div className="flex justify-between text-zinc-400">
                <span>SUBTOTAL</span>
                <span className="text-white">${selectedReceipt.subtotal}</span>
              </div>
              {selectedReceipt.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>DISCOUNT</span>
                  <span>-${selectedReceipt.discount}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>DISPATCH CHARGE</span>
                <span className="text-white">
                  {selectedReceipt.shippingFee === 0 ? 'COMPLIMENTARY' : `$${selectedReceipt.shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-zinc-900">
                <span>TOTAL PAID</span>
                <span className="text-base font-mono-num">${selectedReceipt.total}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => {
                  window.print();
                }}
                className="px-4 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-mono-num font-bold uppercase cursor-pointer"
              >
                PRINT OFFICIAL INVOICE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
