import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useShop();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
    showToast('Subscribed to Vibe Ware Archival Privileges.');
  };

  return (
    <section className="bg-[#121212] text-white py-16 sm:py-24 px-4 sm:px-8 border-b border-neutral-800">
      <div className="max-w-4xl mx-auto text-center">
        <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.3em] uppercase text-neutral-400 block mb-3">
          STAY IN THE CIRCLE
        </span>

        <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
          JOIN THE VIBE WARE ARCHIVE
        </h2>

        <p className="text-neutral-400 text-xs sm:text-sm mt-3 max-w-lg mx-auto leading-relaxed">
          Receive priority early access to limited seasonal drops, private runway previews, and 10% off your inaugural order.
        </p>

        {submitted ? (
          <div className="mt-8 p-4 bg-neutral-900 border border-neutral-700 max-w-md mx-auto rounded-xs flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-200">
            <Check size={16} className="text-emerald-400" />
            <span>WELCOME TO VIBE WARE ARCHIVE. CHECK YOUR INBOX.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL ADDRESS"
              required
              className="flex-1 bg-neutral-900 border border-neutral-700 px-4 py-3.5 text-xs tracking-wider text-white placeholder:text-neutral-500 focus:outline-none focus:border-white transition-colors"
            />
            <button
              type="submit"
              className="bg-white text-black hover:bg-neutral-200 text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>JOIN</span>
              <ArrowRight size={14} />
            </button>
          </form>
        )}

        <p className="text-[10px] text-neutral-600 mt-4 tracking-wider uppercase">
          BY SUBSCRIBING, YOU AGREE TO OUR PRIVACY POLICY AND TERMS OF ARCHIVE MEMBERSHIP.
        </p>
      </div>
    </section>
  );
};
