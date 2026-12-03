import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const CategoryStrip: React.FC = () => {
  const { setSelectedCategory } = useShop();

  const categories = [
    {
      title: 'MEN',
      tagline: 'Elevated everyday essentials.',
      cta: 'SHOP MEN',
      image: '/images/hd-cat-men.jpg',
      category: 'Men',
    },
    {
      title: 'WOMEN',
      tagline: 'Effortless style for every you.',
      cta: 'SHOP WOMEN',
      image: '/images/hd-cat-women.jpg',
      category: 'Women',
    },
    {
      title: 'KIDS',
      tagline: 'Comfort meets cool everyday.',
      cta: 'SHOP KIDS',
      image: '/images/hd-cat-kids.jpg',
      category: 'Kids',
    },
  ];

  const handleSelect = (category: string) => {
    setSelectedCategory(category);
    const el = document.getElementById('best-of-vibeware');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#0d0d0d] text-white py-10 sm:py-14 px-4 sm:px-8 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {categories.map((item) => (
            <div
              key={item.title}
              onClick={() => handleSelect(item.category)}
              className="group flex items-center gap-5 p-3 rounded-sm hover:bg-neutral-900/60 transition-all duration-300 cursor-pointer border border-transparent hover:border-neutral-800"
            >
              {/* Portrait Thumbnail */}
              <div className="w-20 h-24 sm:w-22 sm:h-28 shrink-0 overflow-hidden bg-neutral-900 rounded-xs relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-108 transition-all duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              </div>

              {/* Text Info */}
              <div className="flex flex-col justify-center">
                <h3 className="font-editorial text-lg sm:text-xl font-bold tracking-widest uppercase text-white">
                  {item.title}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm font-normal mt-1 leading-snug">
                  {item.tagline}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] uppercase text-neutral-300 group-hover:text-white group-hover:translate-x-1 transition-all">
                  <span>{item.cta}</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
