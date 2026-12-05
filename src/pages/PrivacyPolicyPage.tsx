import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <button
            onClick={() => navigateTo('home')}
            className="inline-flex items-center gap-1.5 text-xs font-mono-num text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN HOME</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-mono-num text-zinc-500 uppercase">
            <Shield className="w-4 h-4 text-zinc-400" />
            <span>LEGAL & DATA ENCRYPTION STANDARD</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            PRIVACY POLICY
          </h1>
          <p className="text-xs font-mono-num text-zinc-400">
            LAST AMENDED: OCTOBER 2026 // EDITION FW26
          </p>
        </div>
      </div>

      {/* Legal Prose Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10 text-xs sm:text-sm font-mono-num text-zinc-300 leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            01. COMMITMENT TO CLIENT ANONYMITY & PRIVACY
          </h2>
          <p>
            THE DRIP OFF operates on principles of discretion and digital minimalism. We gather only the minimal 
            information required to allocate consignment releases, complete customs clearances, and deliver garments 
            to your nominated address. We never monetize, sell, or syndicate client information to third-party ad networks.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            02. INFORMATION WE RECORD
          </h2>
          <p>
            When registering for the Noir Registry or placing a consignment order, we capture:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-zinc-400">
            <li>Identity parameters: Full name, encrypted passcodes, and VIP membership ID.</li>
            <li>Logistics coordinates: Physical delivery address, billing location, and contact phone number.</li>
            <li>Silhouette parameters: Stored garment size preferences (e.g. Boxy Large, Volumetric XL).</li>
            <li>Consignment history: Completed releases, tracking numbers, and receipt archives.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            03. PAYMENT DATA SECURITY
          </h2>
          <p>
            All simulated and real monetary transactions are routed through Level 1 PCI-DSS compliant tokenized 
            gateways. Raw payment credentials and credit card numbers are never stored on THE DRIP OFF server infrastructure.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            04. DROP RAFFLE INTEGRITY & ANTI-BOT PROTECTIONS
          </h2>
          <p>
            To ensure human collectors receive authentic access to limited runs of 150 pieces, our platform implements 
            telemetry analysis strictly to identify automated bot networks and ticket scalpers. IP data gathered during 
            drop release windows is pruned after 48 hours.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-base font-bold uppercase tracking-widest text-white border-b border-zinc-900 pb-2">
            05. CLIENT RIGHTS (GDPR & CCPA COMPLIANCE)
          </h2>
          <p>
            At any juncture, clients may petition for complete extraction or permanent eradication of their profile 
            records by directing a request to our concierge at <span className="text-white">privacy@thedripoff.studio</span>.
          </p>
        </section>
      </div>
    </div>
  );
};
