import React from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    searchQuery,
    setSearchQuery,
    setActiveQuickView,
    formatPrice,
  } = useShop();

  if (!isSearchOpen) return null;

  const popularSearches = ['Nike', 'Air Jordan', 'Adidas', 'Puma', 'Hoodie', 'Jacket', 'Sweater', 'Tee'];

  const results = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 overflow-y-auto animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-[#dedcd7] rounded-xs shadow-2xl z-10 border border-[#cfccc4] overflow-hidden animate-in slide-in-from-top-4 duration-300">
        
        {/* Search Bar Input */}
        <div className="p-4 sm:p-6 border-b border-[#cfccc4] flex items-center gap-3">
          <Search size={22} className="text-black shrink-0" />
          <input
            type="text"
            placeholder="Search products, styles, collections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-base sm:text-lg font-bold text-black placeholder:text-neutral-500 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 text-neutral-500 hover:text-black"
            >
              <X size={18} />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-xs font-bold uppercase tracking-wider text-neutral-600 hover:text-black ml-2"
          >
            ESC
          </button>
        </div>

        {/* Popular Tags */}
        <div className="px-6 py-3.5 bg-[#d6d4ce] flex flex-wrap items-center gap-2 border-b border-[#cfccc4]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
            POPULAR:
          </span>
          {popularSearches.map((tag) => (
            <button
              key={tag}
              onClick={() => setSearchQuery(tag)}
              className="text-[11px] font-semibold text-black bg-white/60 hover:bg-black hover:text-white px-2.5 py-0.5 rounded-xs transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-4 sm:p-6 divide-y divide-[#cfccc4]">
          {searchQuery && results.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-sm font-bold uppercase text-black">
                NO PIECES FOUND FOR "{searchQuery}"
              </p>
              <p className="text-xs text-neutral-600 mt-1">
                Try searching for "nike", "hoodie", "jacket", or "sweater".
              </p>
            </div>
          ) : results.length > 0 ? (
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  setActiveQuickView(product);
                  setIsSearchOpen(false);
                }}
                className="py-3 flex items-center justify-between hover:bg-[#d6d4ce]/50 px-3 rounded-xs cursor-pointer group transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-14 bg-[#bbb8b0] overflow-hidden rounded-xs shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-black group-hover:text-neutral-700">
                      {product.name}
                    </h5>
                    <p className="text-[11px] text-neutral-600">
                      {product.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-black">
                    {formatPrice(product.priceUSD)}
                  </span>
                  <ArrowRight size={14} className="text-neutral-400 group-hover:text-black group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-neutral-500 text-xs">
              Type to explore styles across the Vibe Ware archive.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
