import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';

export const WishlistPage: React.FC = () => {
  const {
    wishlist,
    toggleWishlist,
    addToCart,
    formatPrice,
    setActiveQuickView,
    navigate,
  } = useShop();

  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const getSize = (productId: string, sizes: string[]) =>
    selectedSizes[productId] || sizes[0] || 'M';

  const handleMoveAll = () => {
    wishlistProducts.forEach((p) => {
      addToCart(p, getSize(p.id, p.sizes));
      toggleWishlist(p.id);
    });
    navigate('/cart');
  };

  return (
    <section className="bg-[#e7e6e4] min-h-[75vh] py-12 sm:py-16 px-4 sm:px-8 border-b border-[#cfccc4]">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#cfccc4]">
          <div>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black mb-4 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back to Store</span>
            </button>
            <h1 className="font-editorial text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">
              MY WISHLIST ({wishlistProducts.length})
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              Your saved footwear and apparel pieces ready to move to your bag.
            </p>
          </div>

          {wishlistProducts.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleMoveAll}
                className="bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.18em] px-6 py-3.5 inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag size={15} />
                <span>Move All to Bag</span>
              </button>
              <button
                onClick={() => navigate('/cart')}
                className="border border-black text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View Bag</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Empty State or Grid */}
        {wishlistProducts.length === 0 ? (
          <div className="text-center py-20 px-6 bg-[#dedcd7] border border-[#cfccc4] mt-10">
            <div className="w-16 h-16 rounded-full bg-[#d6d4ce] flex items-center justify-center text-neutral-600 mx-auto mb-4">
              <Heart size={28} />
            </div>
            <h2 className="font-editorial text-xl font-black uppercase text-black">
              No Saved Pieces Yet
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-md mx-auto">
              Tap the heart icon on any sneaker, hoodie, jacket, or knit to save it to your wishlist page.
            </p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 transition-colors cursor-pointer"
            >
              Discover Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-10">
            {wishlistProducts.map((product) => {
              const activeSize = getSize(product.id, product.sizes);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#e1e0dc] border border-[#cfccc4] hover:border-black/60 transition-all duration-300 overflow-hidden"
                >
                  <div
                    onClick={() => setActiveQuickView(product)}
                    className="relative aspect-3/4 w-full bg-[#d6d4ce] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-black text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1">
                        {product.badge}
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-black text-black hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                      aria-label={`Remove ${product.name} from wishlist`}
                      title="Remove from wishlist"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="p-4 flex flex-col justify-between grow">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                          {product.brand || product.category}
                        </span>
                        <span className="text-sm font-extrabold text-black">
                          {formatPrice(product.priceUSD)}
                        </span>
                      </div>

                      <h2
                        onClick={() => setActiveQuickView(product)}
                        className="text-xs sm:text-sm font-bold uppercase tracking-wider text-black cursor-pointer hover:text-neutral-700 line-clamp-1"
                      >
                        {product.name}
                      </h2>
                      <p className="text-[11px] text-neutral-600 mt-0.5 line-clamp-1">
                        {product.subtitle}
                      </p>

                      {/* Size Picker */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {product.sizes.slice(0, 4).map((size) => (
                          <button
                            key={size}
                            onClick={() =>
                              setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))
                            }
                            className={`text-[10px] font-bold px-2 py-0.5 border transition-colors cursor-pointer ${
                              activeSize === size
                                ? 'border-black bg-black text-white'
                                : 'border-neutral-400 bg-white/50 text-neutral-800 hover:border-black'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#cfccc4] flex items-center gap-2">
                      <button
                        onClick={() => {
                          addToCart(product, activeSize);
                          toggleWishlist(product.id);
                        }}
                        className="flex-1 bg-black text-white hover:bg-neutral-800 text-[10px] font-bold uppercase tracking-wider py-2.5 px-3 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag size={13} />
                        <span>Move to Bag</span>
                      </button>
                      <button
                        onClick={() => setActiveQuickView(product)}
                        className="p-2.5 border border-neutral-400 bg-white/50 hover:bg-black hover:text-white hover:border-black transition-colors cursor-pointer"
                        title="Quick View"
                        aria-label={`Quick view ${product.name}`}
                      >
                        <Eye size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
