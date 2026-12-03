import React from 'react';
import { useShop } from '../context/ShopContext';

export const CampaignSection: React.FC = () => {
  const { setSelectedCategory } = useShop();

  const handleExplore = () => {
    setSelectedCategory('All');
    const el = document.getElementById('best-of-vibeware');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#c7c6c4] border-b border-[#b8b7b4] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px] lg:min-h-[540px]">
          
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-6 py-12 lg:py-16 flex flex-col justify-center pr-0 lg:pr-12">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase text-neutral-800 mb-4 block">
              NEW SEASON
            </span>

            <h2 className="font-editorial text-5xl sm:text-6xl md:text-7xl font-black text-black tracking-tight leading-[0.95] uppercase">
              NEW<br />
              VIBES
            </h2>

            <p className="text-neutral-700 text-sm sm:text-base font-normal mt-6 max-w-md leading-relaxed">
              Discover everything new and now. Structural tailoring, relaxed silhouettes, and subdued monochrome palettes built for everyday ease.
            </p>

            <div className="mt-8">
              <button
                onClick={handleExplore}
                className="bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.2em] px-8 py-4 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
              >
                EXPLORE COLLECTION
              </button>
            </div>
          </div>

          {/* Right Column: High-Fashion Portrait */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end items-end h-full">
            <div className="relative w-full max-w-[480px] h-[380px] sm:h-[460px] lg:h-[520px] overflow-hidden flex items-end justify-center">
              <img
                src="/images/hd-campaign-portrait.jpg"
                alt="Vibe Ware Campaign New Vibes Portrait"
                className="w-full h-full object-cover object-top filter grayscale contrast-105 brightness-98 transition-transform duration-700 hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#c7c6c4]/40 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
