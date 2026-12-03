import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer: React.FC = () => {
  const { navigateToCategory } = useShop();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 pr-0 lg:pr-8">
            <h3 className="font-editorial text-3xl font-black tracking-tight text-white uppercase">
              VIBE WARE
            </h3>
            <p className="text-neutral-400 text-xs mt-3 leading-relaxed max-w-sm">
              Fashion that moves with you. Minimalist architectural menswear, womenswear, and elevated youth apparel designed for effortless presence and timeless silhouettes.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs font-bold tracking-widest text-neutral-400">
              <a href="#" className="hover:text-white transition-colors">INSTAGRAM</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">TIKTOK</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">PINTEREST</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">YOUTUBE</a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-200 mb-4">
              COLLECTION
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li>
                <button
                  onClick={() => navigateToCategory('Men')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Men's Essentials
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('Women')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Women's Tailoring
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('Kids')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Youth & Kids
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateToCategory('Outerwear')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Trench & Outerwear
                </button>
              </li>
              <li>
                <a href="#new" className="hover:text-white transition-colors">
                  Seasonal Campaign 2024
                </a>
              </li>
            </ul>
          </div>

          {/* Client Services */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-200 mb-4">
              ASSISTANCE
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><a href="#orders" className="hover:text-white transition-colors">Order Tracking</a></li>
              <li><a href="#shipping" className="hover:text-white transition-colors">Shipping & Customs</a></li>
              <li><a href="#returns" className="hover:text-white transition-colors">Complimentary Returns</a></li>
              <li><a href="#care" className="hover:text-white transition-colors">Garment Care Guide</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Concierge Support</a></li>
            </ul>
          </div>

          {/* Studio & Legal */}
          <div>
            <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-200 mb-4">
              THE STUDIO
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><a href="#about" className="hover:text-white transition-colors">Brand Heritage</a></li>
              <li><a href="#sustainability" className="hover:text-white transition-colors">Circular Textiles</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#press" className="hover:text-white transition-colors">Press & Media</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Privacy & Legal</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top & Vercel Ready */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 VIBE WARE STUDIOS INC. ALL RIGHTS RESERVED.</span>
            <span>•</span>
            <span className="text-neutral-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              VERCEL DEPLOYMENT READY
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-white transition-colors group cursor-pointer uppercase tracking-wider text-[10px] font-bold"
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};
