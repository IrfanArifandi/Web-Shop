import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useShop();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300 pointer-events-none">
      <div className="bg-black text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-xs shadow-2xl border border-neutral-700 flex items-center gap-2.5 pointer-events-auto">
        <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
};
