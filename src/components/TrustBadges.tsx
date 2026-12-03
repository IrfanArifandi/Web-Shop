import React from 'react';
import { Truck, RotateCcw, Award, ShieldCheck } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: <Truck size={24} strokeWidth={1.5} />,
      title: 'FAST DELIVERY',
      subtitle: 'Quick & safe delivery',
    },
    {
      icon: <RotateCcw size={24} strokeWidth={1.5} />,
      title: 'EASY RETURNS',
      subtitle: 'Within 15 days',
    },
    {
      icon: <Award size={24} strokeWidth={1.5} />,
      title: 'QUALITY ASSURED',
      subtitle: 'Best fashion, best quality',
    },
    {
      icon: <ShieldCheck size={24} strokeWidth={1.5} />,
      title: 'SECURE PAYMENT',
      subtitle: '100% secure checkout',
    },
  ];

  return (
    <section className="bg-[#e4e3e1] py-8 sm:py-10 px-4 sm:px-8 border-b border-[#cfccc4]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {badges.map((badge, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3.5 group cursor-default"
            >
              <div className="w-11 h-11 shrink-0 rounded-xs border border-neutral-400/60 flex items-center justify-center text-black bg-[#e1e0dc] group-hover:bg-black group-hover:text-white transition-colors duration-300">
                {badge.icon}
              </div>
              <div>
                <h4 className="text-[11px] sm:text-xs font-bold tracking-[0.15em] uppercase text-black leading-snug">
                  {badge.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-neutral-600 font-normal mt-0.5">
                  {badge.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
