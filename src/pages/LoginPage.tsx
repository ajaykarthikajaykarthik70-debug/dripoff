import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const LoginPage: React.FC = () => {
  const { loginUser, navigateTo } = useShop();
  const [email, setEmail] = useState('j.vane@noir-archive.studio');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(email || 'j.vane@noir-archive.studio', 'Julian Vane');
    navigateTo('account');
  };

  const handleDemoLogin = () => {
    loginUser('j.vane@noir-archive.studio', 'Julian Vane (VIP Member)');
    navigateTo('account');
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail) return;
    setResetSuccess(true);
    setTimeout(() => {
      setResetSuccess(false);
      setForgotModalOpen(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-8 bg-zinc-950 border border-zinc-900 p-8 sm:p-10 shadow-2xl">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-mono-num uppercase tracking-[0.3em] text-zinc-500 block">
            HOUSE OF THE DRIP OFF
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
            CLIENT AUTHENTICATION
          </h1>
          <p className="text-xs font-mono-num text-zinc-400">
            Sign in to access reserved drops, consignment tracking & sizing preferences.
          </p>
        </div>

        {/* 1-Click VIP Demo Login Button */}
        <div className="p-3 bg-zinc-900/60 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono-num text-zinc-400">
            <span>PREVIEW MODE SHORTCUT:</span>
            <span className="text-white font-bold">VIP DEMO</span>
          </div>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-mono-num uppercase tracking-wider flex items-center justify-center gap-2 border border-zinc-700 transition-colors cursor-pointer"
          >
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>INSTANT 1-CLICK DEMO LOGIN (JULIAN VANE)</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
              CLIENT EMAIL
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                PASSCODE
              </label>
              <button
                type="button"
                onClick={() => setForgotModalOpen(true)}
                className="text-[11px] font-mono-num text-zinc-500 hover:text-white underline cursor-pointer"
              >
                FORGOT PASSCODE?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-zinc-500 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono-num text-zinc-400">
            <input
              type="checkbox"
              id="remember"
              defaultChecked
              className="accent-white bg-zinc-900 border-zinc-800"
            />
            <label htmlFor="remember" className="cursor-pointer">
              Maintain active session on this terminal
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <span>SIGN IN TO NOIR VAULT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Switch to Registration */}
        <div className="text-center pt-4 border-t border-zinc-900 space-y-2">
          <p className="text-xs font-mono-num text-zinc-400">
            Do not possess a VIP membership ID yet?
          </p>
          <button
            onClick={() => navigateTo('register')}
            className="text-xs font-mono-num uppercase tracking-wider text-white underline underline-offset-4 hover:text-zinc-300 cursor-pointer"
          >
            REQUEST REGISTRATION / JOIN NOIR CLUB
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-600 font-mono-num uppercase tracking-wider text-center">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>END-TO-END ENCRYPTED CLIENT CREDENTIALS</span>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-950 border border-zinc-800 p-6 max-w-sm w-full space-y-4 text-white">
            <h3 className="font-display text-sm font-bold uppercase tracking-widest">
              RESET CLIENT PASSCODE
            </h3>
            <p className="text-xs font-mono-num text-zinc-400">
              Enter your registered client email to receive a temporary recovery token.
            </p>
            <form onSubmit={handleResetPassword} className="space-y-3">
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="CLIENT EMAIL"
                className="w-full bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs font-mono-num text-white uppercase focus:outline-hidden"
              />
              {resetSuccess && (
                <p className="text-[11px] font-mono-num text-emerald-400">
                  ✓ Token dispatched. Check your encrypted inbox.
                </p>
              )}
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="flex-1 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-mono-num uppercase"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-white text-black hover:bg-zinc-200 text-xs font-bold font-mono-num uppercase"
                >
                  SEND TOKEN
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
