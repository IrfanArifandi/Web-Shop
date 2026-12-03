import React from 'react';
import { useShop } from '../context/ShopContext';
import type { Currency } from '../types';

export const TopBar: React.FC = () => {
  const { currency, setCurrency } = useShop();

  return (
    <div className="bg-black text-white text-[11px] font-medium tracking-wider uppercase px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between border-b border-neutral-800 transition-colors">
      <div className="flex items-center gap-3">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
        <span className="text-neutral-300">
          FREE DELIVERY ON ORDERS ABOVE {currency === 'IDR' ? 'RP 500.000' : currency === 'EUR' ? '€80' : '$99'}
        </span>
      </div>

      <div className="hidden md:flex items-center gap-6 text-neutral-400">
        <a href="#download" className="hover:text-white transition-colors cursor-pointer">
          DOWNLOAD APP
        </a>
        <span className="text-neutral-700">|</span>
        <a href="#track" className="hover:text-white transition-colors cursor-pointer">
          TRACK ORDER
        </a>
        <span className="text-neutral-700">|</span>
        <a href="#help" className="hover:text-white transition-colors cursor-pointer">
          HELP
        </a>
        <span className="text-neutral-700">|</span>
        
        {/* Currency Switcher */}
        <div className="flex items-center gap-1.5 text-neutral-300">
          <span className="text-[10px] text-neutral-500">REGION:</span>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="bg-neutral-900 border border-neutral-700 rounded px-1.5 py-0.5 text-[10px] font-bold text-white focus:outline-none focus:border-white cursor-pointer"
          >
            <option value="USD">USD ($)</option>
            <option value="IDR">IDR (Rp)</option>
            <option value="EUR">EUR (€)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
