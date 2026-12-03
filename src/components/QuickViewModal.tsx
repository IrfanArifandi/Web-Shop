import React, { useState } from 'react';
import { X, Heart, ShoppingBag, Check, ShieldCheck, RefreshCw } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const QuickViewModal: React.FC = () => {
  const {
    activeQuickView,
    setActiveQuickView,
    addToCart,
    wishlist,
    toggleWishlist,
    formatPrice,
  } = useShop();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  if (!activeQuickView) return null;

  const currentSize = selectedSize || activeQuickView.sizes[0] || 'M';
  const currentColor = selectedColor || activeQuickView.colors[0]?.name || 'Standard';
  const isFavorite = wishlist.includes(activeQuickView.id);

  const handleAddToCart = () => {
    addToCart(activeQuickView, currentSize, currentColor, quantity);
    setActiveQuickView(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={() => setActiveQuickView(null)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-[#dedcd7] rounded-xs shadow-2xl overflow-hidden z-10 border border-[#b8b5ad] my-8 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setActiveQuickView(null)}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/10 hover:bg-black text-black hover:text-white flex items-center justify-center transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative aspect-3/4 md:aspect-auto h-full min-h-[360px] bg-[#d6d4ce] overflow-hidden">
            <img
              src={activeQuickView.image}
              alt={activeQuickView.name}
              className="w-full h-full object-cover object-center"
            />
            {activeQuickView.badge && (
              <span className="absolute top-4 left-4 bg-black text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1">
                {activeQuickView.badge}
              </span>
            )}
          </div>

          {/* Product Options & Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-neutral-600 block">
                VIBE WARE ARCHIVE • {activeQuickView.category}
              </span>

              <h3 className="font-editorial text-2xl font-black uppercase text-black tracking-tight mt-1">
                {activeQuickView.name}
              </h3>

              <p className="text-sm text-neutral-600 mt-1">
                {activeQuickView.subtitle}
              </p>

              <div className="text-xl font-extrabold text-black mt-3">
                {formatPrice(activeQuickView.priceUSD)}
              </div>

              {/* Color Selection */}
              <div className="mt-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-black block mb-2">
                  COLOR: <span className="font-normal text-neutral-600">{currentColor}</span>
                </span>
                <div className="flex items-center gap-2">
                  {activeQuickView.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-7 h-7 rounded-full border-2 transition-all flex items-center justify-center cursor-pointer ${
                        currentColor === c.name ? 'border-black scale-110 shadow-sm' : 'border-neutral-400'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    >
                      {currentColor === c.name && (
                        <Check
                          size={12}
                          className={
                            ['#faf9f6', '#e8e5dc', '#ffffff', '#f2f2f2', '#f7f7f7', '#fcfcfc', '#ede8dd', '#eee9dd', '#ded9cd', '#d8d3c5', '#f2eee9'].includes(c.hex.toLowerCase())
                              ? 'text-black'
                              : 'text-white'
                          }
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-black">
                    SELECT SIZE
                  </span>
                  <a
                    href="#sizeguide"
                    onClick={(e) => {
                      e.preventDefault();
                      const isFootwear = activeQuickView.sizes.some((s) => s.startsWith('US'));
                      alert(
                        isFootwear
                          ? 'Standard Sneaker Sizing: True to size. For wide feet, consider going up half a size.'
                          : 'Standard European & International oversized modern silhouette sizing.'
                      );
                    }}
                    className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 underline hover:text-black"
                  >
                    Size Guide
                  </a>
                </div>

                <div className="flex flex-wrap gap-2">
                  {activeQuickView.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`text-xs font-bold px-3.5 py-2 rounded-xs border transition-all cursor-pointer ${
                        currentSize === size
                          ? 'border-black bg-black text-white'
                          : 'border-neutral-400 bg-white/40 text-neutral-800 hover:border-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-700 leading-relaxed mt-6 pt-4 border-t border-[#cfccc4]">
                {activeQuickView.description}
              </p>
            </div>

            {/* Actions: Add to Bag + Wishlist */}
            <div className="mt-8 pt-4 border-t border-[#cfccc4] space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-neutral-400 bg-white/60 rounded-xs">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2.5 text-xs hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-black">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2.5 text-xs hover:bg-black hover:text-white transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.2em] py-3.5 px-6 rounded-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                >
                  <ShoppingBag size={15} />
                  <span>ADD TO BAG</span>
                </button>

                <button
                  onClick={() => toggleWishlist(activeQuickView.id)}
                  className={`p-3.5 rounded-xs border border-neutral-400 transition-colors cursor-pointer ${
                    isFavorite ? 'bg-black text-white' : 'bg-white/60 text-black hover:bg-black hover:text-white'
                  }`}
                  aria-label="Wishlist"
                >
                  <Heart size={16} className={isFavorite ? 'fill-white' : ''} />
                </button>
              </div>

              <div className="flex items-center justify-between text-[10px] text-neutral-600 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={12} /> Authentic Vibe Ware Guarantee
                </span>
                <span className="flex items-center gap-1">
                  <RefreshCw size={12} /> 15-day complimentary exchange
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
