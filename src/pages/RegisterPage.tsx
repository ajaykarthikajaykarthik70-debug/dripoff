import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const RegisterPage: React.FC = () => {
  const { registerUser, navigateTo } = useShop();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [sizingPreference, setSizingPreference] = useState('Large (Boxy Cut)');
  const [newsletterOptIn, setNewsletterOptIn] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    registerUser({
      name: `${firstName} ${lastName}`.trim() || 'Valued Member',
      email: email || 'member@noir-archive.studio',
      sizingPreference,
    });
    navigateTo('account');
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full mx-auto space-y-8 bg-zinc-950 border border-zinc-900 p-8 sm:p-10 shadow-2xl">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-mono-num uppercase tracking-[0.3em] text-zinc-500 block">
            HOUSE OF THE DRIP OFF
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
            JOIN NOIR REGISTRY
          </h1>
          <p className="text-xs font-mono-num text-zinc-400">
            Create your client profile for pre-drop access, custom tailoring records, and concierge support.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                FIRST NAME
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="JULIAN"
                className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                LAST NAME
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="VANE"
                className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
              />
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
              placeholder="J.VANE@NOIR-ARCHIVE.STUDIO"
              className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
              CREATE PASSCODE
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="MINIMUM 8 CHARACTERS"
              className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
              PRIMARY SIZING PREFERENCE
            </label>
            <select
              value={sizingPreference}
              onChange={(e) => setSizingPreference(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs font-mono-num text-white focus:outline-hidden"
            >
              <option value="Small (Architectural Slim)">SMALL (ARCHITECTURAL SLIM)</option>
              <option value="Medium (Standard Relaxed)">MEDIUM (STANDARD RELAXED)</option>
              <option value="Large (Boxy Cut)">LARGE (BOXY CUT - RECOMMENDED)</option>
              <option value="X-Large (Extreme Volumetric)">X-LARGE (EXTREME VOLUMETRIC)</option>
            </select>
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-start gap-2.5 text-xs font-mono-num text-zinc-400 cursor-pointer">
              <input
                type="checkbox"
                checked={newsletterOptIn}
                onChange={(e) => setNewsletterOptIn(e.target.checked)}
                className="mt-0.5 accent-white bg-zinc-900 border-zinc-800"
              />
              <span>
                Receive confidential private invitations and drop passcodes 2 hours prior to public release.
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer mt-4"
          >
            <span>REGISTER MEMBERSHIP</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-4 border-t border-zinc-900 space-y-2">
          <p className="text-xs font-mono-num text-zinc-400">
            Already possess an active client profile?
          </p>
          <button
            onClick={() => navigateTo('login')}
            className="text-xs font-mono-num uppercase tracking-wider text-white underline underline-offset-4 hover:text-zinc-300 cursor-pointer"
          >
            SIGN IN TO EXISTING ACCOUNT
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-600 font-mono-num uppercase tracking-wider text-center">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>STRICT PRIVACY POLICY · NO DATA BROKERING</span>
        </div>
      </div>
    </div>
  );
};
