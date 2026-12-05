import React, { useState } from 'react';
import { X, Bell, Check, ShieldCheck } from 'lucide-react';
import { ProductRow } from '../types/database';
import { productService } from '../services/productService';
import { useShop } from '../context/ShopContext';

interface RestockWaitlistModalProps {
  product: ProductRow | null;
  selectedSize?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const RestockWaitlistModal: React.FC<RestockWaitlistModalProps> = ({
  product,
  selectedSize,
  isOpen,
  onClose,
}) => {
  const { user, showToast } = useShop();
  const [email, setEmail] = useState(user?.email || '');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sizeChoice, setSizeChoice] = useState(selectedSize || product?.sizes[0] || 'M');

  if (!isOpen || !product) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    await productService.joinWaitlist(email, product, sizeChoice);
    setIsSubmitted(true);
    showToast('Waitlist Joined', `We will alert ${email} when Size ${sizeChoice} restocks.`);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in">
      <div className="bg-zinc-950 border border-zinc-800 p-6 sm:p-8 max-w-md w-full space-y-6 text-white shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono-num text-amber-400 uppercase tracking-widest">
            <Bell className="w-3.5 h-3.5" />
            <span>ARCHIVE ALLOCATION ALERT</span>
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
            JOIN RESTOCK WAITLIST
          </h3>
          <p className="text-xs font-mono-num text-zinc-400 leading-relaxed">
            <strong className="text-white">{product.name}</strong> is currently unavailable in limited inventory. 
            Register your client email to receive priority reserve access if a restock allocation opens.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
              TARGET PROPORTION / SIZE
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {product.sizes.map((sz) => (
                <button
                  type="button"
                  key={sz}
                  onClick={() => setSizeChoice(sz)}
                  className={`py-2 text-xs font-mono-num border transition-colors cursor-pointer ${
                    sizeChoice === sz
                      ? 'border-white bg-white text-black font-bold'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
              CLIENT EMAIL
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="CLIENT@DOMAIN.COM"
              className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {isSubmitted ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>RESERVATION ALERT CONFIRMED</span>
              </>
            ) : (
              <span>REQUEST RESTOCK RESERVATION</span>
            )}
          </button>
        </form>

        <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 font-mono-num uppercase tracking-wider text-center pt-1 border-t border-zinc-900">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ZERO SPAM · NOTIFICATION DISPATCHED ONCE PER RESTOCK</span>
        </div>
      </div>
    </div>
  );
};
