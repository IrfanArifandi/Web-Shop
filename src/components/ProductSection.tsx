import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { useShop } from '../context/ShopContext';

export const ProductSection: React.FC = () => {
  const { selectedCategory, setSelectedCategory } = useShop();

  const categories = [
    { label: 'All', key: 'All' },
    { label: 'Sneakers', key: 'Sneakers' },
    { label: 'Hoodies', key: 'Hoodie' },
    { label: 'Jackets', key: 'Jacket' },
    { label: 'Sweaters', key: 'Sweater' },
    { label: 'Tees', key: 'Pakaian' },
  ];

  const isContextCategory = !categories.some(
    (c) => c.key.toLowerCase() === selectedCategory.toLowerCase()
  );

  const filteredProducts = PRODUCTS.filter((item) => {
    if (selectedCategory === 'All') return true;
    const target = selectedCategory.toLowerCase();

    if (target === 'outerwear') {
      return item.category.toLowerCase() === 'jacket' || item.category.toLowerCase() === 'hoodie';
    }
    if (target === 'men') {
      return [
        'gazu-01', 'gazu-03', 'gazu-04', 'gazu-05', 'gazu-07',
        'gazu-09', 'gazu-11', 'gazu-12', 'gazu-13', 'gazu-15', 'gazu-16',
      ].includes(item.id);
    }
    if (target === 'women') {
      return [
        'gazu-02', 'gazu-06', 'gazu-08', 'gazu-10',
        'gazu-13', 'gazu-14', 'gazu-15', 'gazu-16',
      ].includes(item.id);
    }
    if (target === 'kids') {
      return ['gazu-02', 'gazu-03', 'gazu-06', 'gazu-08', 'gazu-10', 'gazu-16'].includes(item.id);
    }
    if (target === 'apparel') {
      return ['hoodie', 'jacket', 'sweater', 'pakaian'].includes(item.category.toLowerCase());
    }

    return (
      item.category.toLowerCase() === target ||
      item.brand?.toLowerCase() === target ||
      item.name.toLowerCase().includes(target)
    );
  });

  return (
    <section id="best-of-vibeware" className="bg-[#e7e6e4] py-14 sm:py-20 px-4 sm:px-8 border-b border-[#cfccc4]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header: BEST OF VIBE WARE + Filter Tabs + VIEW ALL */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#cfccc4]">
          <div>
            <h2 className="font-editorial text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-black">
              BEST OF VIBE WARE
            </h2>
            <p className="text-neutral-600 text-xs sm:text-sm mt-1">
              Curated essentials from our core wardrobe and seasonal archive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {isContextCategory && (
              <span className="text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-black text-white shadow-xs">
                {selectedCategory}
              </span>
            )}
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
                  selectedCategory.toLowerCase() === cat.key.toLowerCase()
                    ? 'bg-black text-white shadow-xs'
                    : 'bg-transparent text-neutral-600 hover:text-black border border-neutral-300 hover:border-black'
                }`}
              >
                {cat.label}
              </button>
            ))}

            <button
              onClick={() => setSelectedCategory('All')}
              className="group ml-2 text-[11px] font-bold uppercase tracking-[0.2em] text-black border-b border-black pb-0.5 flex items-center gap-1 hover:opacity-70 transition-all cursor-pointer"
            >
              <span>VIEW ALL</span>
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Product Cards Grid (4 Columns matching screenshot) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 lg:gap-8 mt-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-[#dedcd7] rounded-sm mt-8">
            <p className="text-neutral-600 font-medium text-sm">
              No items currently listed under "{selectedCategory}".
            </p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-4 bg-black text-white text-xs font-bold uppercase tracking-widest px-6 py-2.5 hover:bg-neutral-800 transition"
            >
              SHOW ALL PIECES
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
