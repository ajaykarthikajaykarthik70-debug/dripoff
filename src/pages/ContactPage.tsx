import React, { useState } from 'react';
import { Mail, Clock, MapPin, ChevronDown, ChevronUp, Check, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const ContactPage: React.FC = () => {
  const { showToast } = useShop();

  const [inquiryType, setInquiryType] = useState('consignment');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'HOW DO DROP RELEASES WORK?',
      a: 'Drops occur in limited capsules of strictly 150 pieces per silhouette. Registered Noir Club members receive an encrypted entry key 2 hours before general release. Once a piece sells out, it enters our permanent archive and is never re-milled.'
    },
    {
      q: 'HOW DOES WORLDWIDE EXPRESS DISPATCH OPERATE?',
      a: 'All consignments are packed in armored matte black archive cases and dispatched via DHL Express. Deliveries to North America, Western Europe, and East Asia typically arrive within 2–4 business days. Express dispatch is complimentary on orders over $250.'
    },
    {
      q: 'WHAT IS YOUR RETURN AND ARCHIVAL EXCHANGE POLICY?',
      a: 'We offer complimentary 30-day returns on all unworn garments with the original tamper-evident security ribbon intact. Due to limited run sizes, exchanges are subject to remaining vault stock.'
    },
    {
      q: 'CAN I BOOK A PRIVATE FITTING AT YOUR SHOWROOMS?',
      a: 'Yes. Private fittings are available at our New York (SoHo), Tokyo (Aoyama), and Paris (Le Marais) ateliers for clients seeking bespoke tailoring consultations or private drop previews.'
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    showToast('Inquiry Transmitted', 'A client concierge representative will respond within 4 hours.');
    setTimeout(() => {
      setName('');
      setEmail('');
      setOrderNumber('');
      setMessage('');
      setIsSent(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Top Banner */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <span className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-500 block">
            CLIENT RELATIONS // CONCIERGE DESK
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            VIP CONCIERGE & SHOWROOMS
          </h1>
          <p className="text-xs sm:text-sm font-mono-num text-zinc-400 max-w-xl">
            For bespoke sizing inquiries, order tracking, press loan requests, 
            or private studio appointments.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-zinc-950 border border-zinc-900 p-8 space-y-6">
            <div className="space-y-1 pb-4 border-b border-zinc-900">
              <h3 className="font-display text-base font-bold uppercase tracking-widest text-white">
                TRANSMIT SECURE INQUIRY
              </h3>
              <p className="text-xs font-mono-num text-zinc-500">
                Average client concierge response SLA: under 4 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                  INQUIRY NATURE
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-3 text-xs font-mono-num text-white focus:outline-hidden"
                >
                  <option value="consignment">CONSIGNMENT & COURIER TRACKING</option>
                  <option value="showroom">PRIVATE SHOWROOM APPOINTMENT</option>
                  <option value="sizing">BESPOKE SIZING CONSULTATION</option>
                  <option value="press">EDITORIAL & STYLING INQUIRY</option>
                  <option value="authenticity">AUTHENTICITY VERIFICATION</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                    CLIENT NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="JULIAN VANE"
                    className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                  />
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
                    placeholder="J.VANE@DOMAIN.COM"
                    className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                  ORDER / CONSIGNMENT NUMBER (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="e.g. TDO-992140"
                  className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white uppercase"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-mono-num uppercase tracking-wider text-zinc-400 block">
                  CONCIERGE MESSAGE
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your request, fit specifications, or appointment date..."
                  className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-3 text-xs font-mono-num text-white placeholder:text-zinc-600 focus:outline-hidden focus:border-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-white text-black hover:bg-zinc-200 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer mt-2"
              >
                {isSent ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>INQUIRY TRANSMITTED</span>
                  </>
                ) : (
                  <span>DISPATCH TO CONCIERGE</span>
                )}
              </button>

              {isSent && (
                <p className="text-xs font-mono-num text-emerald-400 text-center">
                  ✓ Ticket logged. An encrypted confirmation was dispatched to your email.
                </p>
              )}
            </form>
          </div>

          {/* Right: Showrooms & Studio Locations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-zinc-950 border border-zinc-900 p-6 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-zinc-900">
                <MapPin className="w-4 h-4 text-zinc-400" />
                <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                  FLAGSHIP ATELIERS & SHOWROOMS
                </h3>
              </div>

              <div className="space-y-4 text-xs font-mono-num divide-y divide-zinc-900">
                <div className="pt-2">
                  <span className="font-bold text-white block text-sm">NEW YORK // SOHO</span>
                  <p className="text-zinc-400 mt-0.5">483 Broadway, Floor 4, New York, NY 10013</p>
                  <p className="text-zinc-500 text-[11px]">Mon–Sat: 11:00 – 19:00 · By appointment only</p>
                  <p className="text-zinc-500 text-[11px]">ny@thedripoff.studio</p>
                </div>

                <div className="pt-3">
                  <span className="font-bold text-white block text-sm">TOKYO // AOYAMA</span>
                  <p className="text-zinc-400 mt-0.5">5-7-22 Minamiaoyama, Minato-ku, Tokyo 107-0062</p>
                  <p className="text-zinc-500 text-[11px]">Wed–Sun: 12:00 – 20:00 · By appointment only</p>
                  <p className="text-zinc-500 text-[11px]">tokyo@thedripoff.studio</p>
                </div>

                <div className="pt-3">
                  <span className="font-bold text-white block text-sm">PARIS // LE MARAIS</span>
                  <p className="text-zinc-400 mt-0.5">18 Rue de Turenne, 75004 Paris</p>
                  <p className="text-zinc-500 text-[11px]">Tue–Sat: 11:00 – 19:00 · By appointment only</p>
                  <p className="text-zinc-500 text-[11px]">paris@thedripoff.studio</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-zinc-950 border border-zinc-900 space-y-2 text-xs font-mono-num">
              <div className="flex items-center gap-2 text-white font-bold">
                <Clock className="w-4 h-4 text-zinc-400" />
                <span>CLIENT SERVICE HOURS</span>
              </div>
              <p className="text-zinc-400">
                Monday to Saturday, 09:00 – 21:00 EST / JST.
              </p>
              <div className="flex items-center gap-2 pt-2 text-[11px] text-zinc-500">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>DIRECT CONCIERGE LINE RESERVED FOR NOIR VIP MEMBERS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="border-t border-zinc-900 pt-16 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-500 block">
              KNOWLEDGE BASE
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
              FREQUENTLY ASKED QUESTIONS
            </h3>
          </div>

          <div className="max-w-3xl mx-auto divide-y divide-zinc-900 border border-zinc-900 bg-zinc-950">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-5">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left text-xs font-mono-num font-bold uppercase tracking-wider text-white hover:text-zinc-300 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-zinc-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-zinc-600 shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <p className="pt-3 text-xs font-mono-num text-zinc-400 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
