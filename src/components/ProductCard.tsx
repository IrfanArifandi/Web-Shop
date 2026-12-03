import React, { useState } from 'react';
import { Heart, Eye, Plus } from 'lucide-react';
import type { Product } from '../types';
import { useShop } from '../context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart, formatPrice, setActiveQuickView } = useShop();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [hovered, setHovered] = useState(false);

  const isFavorite = wishlist.includes(product.id);

  return (
    <div
      className="group relative flex flex-col bg-[#e1e0dc]/60 rounded-xs overflow-hidden border border-[#d4d1ca] hover:border-black/50 transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Container with Wishlist & Quick Actions */}
      <div className="relative aspect-3/4 w-full bg-[#d6d4ce] overflow-hidden cursor-pointer" onClick={() => setActiveQuickView(product)}>
        
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Wishlist Button (Matches heart icon in screenshot) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 z-10 ${
            isFavorite
              ? 'bg-black text-white'
              : 'bg-white/80 backdrop-blur-xs text-black hover:bg-white hover:scale-110'
          }`}
          aria-label="Save to wishlist"
        >
          <Heart
            size={15}
            className={isFavorite ? 'fill-white stroke-white' : 'stroke-neutral-800'}
          />
        </button>

        {/* Badge (NEW, BESTSELLER, etc.) */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-black text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1">
            {product.badge}
          </div>
        )}

        {/* Hover Quick View Trigger */}
        <div
          className={`absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 transition-all duration-300 ${
            hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveQuickView(product);
            }}
            className="w-full bg-white/95 backdrop-blur-xs text-black hover:bg-black hover:text-white text-[10px] font-bold uppercase tracking-wider py-2.5 px-3 rounded-xs flex items-center justify-center gap-1.5 shadow-md transition-colors"
          >
            <Eye size={13} />
            <span>QUICK VIEW</span>
          </button>
        </div>
      </div>

      {/* Card Info Section */}
      <div className="p-4 flex flex-col justify-between grow">
        <div>
          {/* Colors Swatches */}
          <div className="flex items-center gap-1.5 mb-2">
            {product.colors.map((c, i) => (
              <span
                key={i}
                className="w-2.5 h-2.5 rounded-full border border-black/20"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
            <span className="text-[10px] text-neutral-500 ml-1 font-medium">
              {product.colors.length} {product.colors.length > 1 ? 'tones' : 'tone'}
            </span>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => setActiveQuickView(product)}
            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-black group-hover:text-neutral-700 transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-[11px] text-neutral-600 mt-0.5 line-clamp-1">
            {product.subtitle}
          </p>
        </div>

        {/* Price & Size Selector / Quick Add */}
        <div className="mt-4 pt-3 border-t border-[#d4d1ca] flex items-center justify-between">
          <span className="text-sm font-extrabold text-black tracking-tight">
            {formatPrice(product.priceUSD)}
          </span>

          {/* Size Pills */}
          <div className="flex items-center gap-1">
            {product.sizes.slice(0, 3).map((size) => (
              <button
                key={size}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(size);
                }}
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-xs border transition-colors ${
                  selectedSize === size
                    ? 'border-black bg-black text-white'
                    : 'border-neutral-300 bg-white/50 text-neutral-700 hover:border-black'
                }`}
              >
                {size}
              </button>
            ))}

            {/* Quick Add Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, selectedSize);
              }}
              className="ml-1 w-6 h-6 rounded-xs bg-black text-white hover:bg-neutral-800 flex items-center justify-center transition-colors cursor-pointer"
              title="Add to cart"
            >
              <Plus size={13} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
