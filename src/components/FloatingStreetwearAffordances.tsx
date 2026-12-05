import React, { useState } from 'react';
import { MessageSquare, X, Send, PhoneCall } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const FloatingStreetwearAffordances: React.FC = () => {
  const { showToast, navigateTo } = useShop();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'agent' | 'user'; text: string; time: string }>>([
    {
      sender: 'agent',
      text: 'Welcome to THE DRIP OFF private atelier. How can we assist with your silhouette sizing or order dispatch today?',
      time: 'Just now',
    },
  ]);

  const handleWhatsAppClick = () => {
    // Open WhatsApp concierge
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
      'Hello THE DRIP OFF Concierge, I would like assistance with an archival order or sizing advice.'
    )}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    showToast('WhatsApp Concierge', 'Opening direct VIP support line on WhatsApp.');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userText = chatMessage;
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: userText, time: 'Just now' },
    ]);
    setChatMessage('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: `Thank you for your inquiry regarding "${userText}". Our Tokyo & Milan stylists dispatch replies within 15 minutes. You can also track your consignment in real-time.`,
          time: 'Just now',
        },
      ]);
    }, 800);
  };

  return (
    <>
      {/* 1. Floating WhatsApp Button (Bottom-Left) matching screenshot */}
      <button
        onClick={handleWhatsAppClick}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp with THE DRIP OFF Concierge"
        className="fixed bottom-6 left-6 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-transform duration-200"
      >
        {/* WhatsApp Icon SVG */}
        <svg
          className="w-6 h-6 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.507 14.307l-.009.075c-.338.257-.999.574-1.476.688-.471.113-.768.045-1.135-.067-.367-.113-1.428-.508-2.618-1.57-1.19-1.061-1.748-2.072-1.93-2.391-.181-.318-.046-.574.07-.768.113-.189.261-.397.391-.566.13-.17.172-.284.258-.471.086-.188.043-.352-.022-.493-.065-.141-.58-1.398-.795-1.916-.21-.506-.425-.437-.584-.445l-.499-.009c-.172 0-.45.064-.687.322-.236.257-.902.882-.902 2.15 0 1.269.924 2.496 1.053 2.671.129.175 1.817 2.775 4.402 3.89 2.585 1.115 2.585.743 3.053.698.468-.045 1.507-.616 1.719-1.212.212-.596.212-1.107.149-1.212-.064-.105-.236-.169-.499-.297z" />
          <path d="M12.004 0C5.385 0 .007 5.378.007 11.996c0 2.115.553 4.183 1.603 6.002L.069 24l6.173-1.618a11.954 11.954 0 005.762 1.488h.005c6.619 0 11.997-5.378 11.997-11.997C24.006 5.378 18.623 0 12.004 0zm0 21.843h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.981.999-3.648-.235-.374a9.86 9.86 0 01-1.514-5.214c0-5.449 4.433-9.882 9.888-9.882 2.64 0 5.122 1.028 6.987 2.894a9.82 9.82 0 012.892 6.988c0 5.45-4.434 9.883-9.891 9.883z" />
        </svg>
      </button>

      {/* 2. Floating Live Concierge Chat Button (Bottom-Right) matching screenshot */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        {isChatOpen && (
          <div className="mb-3 w-80 sm:w-96 bg-zinc-950 border border-zinc-800 shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[420px] transition-all">
            {/* Chat Header */}
            <div className="bg-black border-b border-zinc-800 p-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                    ATELIER LIVE CONCIERGE
                  </h4>
                  <p className="text-[10px] font-mono-num text-zinc-400">Online · Tokyo / New York</p>
                </div>
              </div>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-zinc-400 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-3.5 overflow-y-auto space-y-3 font-mono-num text-xs bg-zinc-950/90">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-none leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-white text-black font-semibold'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-200'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-zinc-600 mt-1">{m.time}</span>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="p-2 border-t border-zinc-900 bg-black flex gap-1.5 overflow-x-auto text-[10px] font-mono-num scrollbar-none">
              <button
                type="button"
                onClick={() => navigateTo('orders')}
                className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 whitespace-nowrap border border-zinc-800"
              >
                Track Order
              </button>
              <button
                type="button"
                onClick={() => navigateTo('shop')}
                className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 whitespace-nowrap border border-zinc-800"
              >
                View Collection
              </button>
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 whitespace-nowrap border border-zinc-800"
              >
                Showrooms
              </button>
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-2.5 bg-black border-t border-zinc-800 flex gap-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Ask about sizing or materials..."
                className="flex-1 bg-zinc-900 border border-zinc-800 text-xs px-3 py-2 text-white focus:outline-hidden font-mono-num placeholder:text-zinc-600"
              />
              <button
                type="submit"
                className="px-3 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase cursor-pointer flex items-center justify-center transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}

        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          aria-label="Open Live Concierge Chat"
          title="Open Live Concierge Chat"
          className="relative w-12 h-12 rounded-full bg-black hover:bg-zinc-900 text-white border border-zinc-700 shadow-2xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
        >
          {isChatOpen ? (
            <X className="w-5 h-5 text-white" />
          ) : (
            <MessageSquare className="w-5 h-5 text-white fill-white" />
          )}

          {/* Red unread notification badge '1' matching screenshot */}
          {!isChatOpen && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold font-mono-num flex items-center justify-center border-2 border-black animate-pulse">
              1
            </span>
          )}
        </button>
      </div>
    </>
  );
};
