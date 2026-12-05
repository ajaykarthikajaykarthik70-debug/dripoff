import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useShop();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-zinc-950 border border-zinc-700 p-4 shadow-2xl flex items-start gap-3 transition-all duration-300 animate-in slide-in-from-bottom-5"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          ) : toast.type === 'info' ? (
            <Info className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
          )}

          <div className="flex-1">
            <h5 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              {toast.title}
            </h5>
            {toast.description && (
              <p className="text-[11px] font-mono-num text-zinc-400 mt-0.5 line-clamp-2">
                {toast.description}
              </p>
            )}
          </div>

          <button
            onClick={() => dismissToast(toast.id)}
            className="text-zinc-500 hover:text-white transition-colors cursor-pointer p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
