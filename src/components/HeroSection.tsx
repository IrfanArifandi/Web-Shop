import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const HeroSection: React.FC = () => {
  const { setSelectedCategory } = useShop();

  const scrollToProducts = () => {
    const el = document.getElementById('best-of-vibeware');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#e1e0dc] overflow-hidden pt-6 pb-12 sm:pb-16 select-none border-b border-[#d4d1ca]">
      {/* Hidden SEO Heading */}
      <h1 className="sr-only">Vibe Ware — Fashion That Moves With You — New Collection 2024</h1>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative min-h-[500px] sm:min-h-[620px] lg:min-h-[680px] flex flex-col justify-between">
        
        {/* Top Tag: FASHION THAT MOVES WITH YOU */}
        <div className="pt-2 z-20">
          <div className="text-[11px] sm:text-[13px] font-extrabold tracking-[0.28em] uppercase text-black leading-tight">
            FASHION<br />
            THAT MOVES<br />
            WITH YOU.
          </div>
        </div>

        {/* Center Artwork: Walking Fashion Model over VIBE WARE typographic backdrop */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="relative w-full max-w-4xl h-[460px] sm:h-[580px] lg:h-[660px] flex items-center justify-center">
            <img
              src="/images/hero-vibeware.jpg"
              alt="Vibe Ware Editorial Model in Trench Coat walking across VIBE WARE typography"
              className="w-full h-full object-contain filter contrast-102 brightness-100 transition-transform duration-700 pointer-events-auto"
            />
          </div>
        </div>

        {/* Bottom Floating Bar: Action CTAs on Left, Collection Badge on Right */}
        <div className="relative z-20 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 pt-72 sm:pt-0">
          
          {/* Action CTAs */}
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={scrollToProducts}
              className="bg-black text-white hover:bg-neutral-800 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] px-8 sm:px-10 py-3.5 sm:py-4 transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0"
            >
              SHOP NOW
            </button>

            <button
              onClick={() => {
                setSelectedCategory('Outerwear');
                scrollToProducts();
              }}
              className="group flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-black border-b-2 border-black pb-1 hover:opacity-75 transition-all cursor-pointer"
            >
              <span>EXPLORE NEW IN</span>
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Right Editorial Tag: NEW COLLECTION 2024 */}
          <div className="text-right self-end sm:self-auto">
            <div className="inline-block border-t border-b border-black/50 py-1.5 px-1">
              <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.28em] uppercase text-black leading-tight">
                NEW<br />
                COLLECTION<br />
                2024
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
