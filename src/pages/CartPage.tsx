import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import type { OrderRecord } from '../types';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartTotal,
    cartCount,
    wishlist,
    user,
    removeFromCart,
    updateQuantity,
    placeOrder,
    setActiveQuickView,
    formatPrice,
    navigate,
  } = useShop();

  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [fullName, setFullName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const freeShippingThreshold = 99;
  const progressPercent = Math.min(100, (cartTotal / freeShippingThreshold) * 100);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - cartTotal);

  const discountUSD = promoApplied ? cartTotal * 0.1 : 0;
  const shippingUSD = cartTotal === 0 || amountToFreeShipping === 0 ? 0 : 12;
  const finalTotalUSD = Math.max(0, cartTotal - discountUSD + shippingUSD);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    if (promoInput.trim().toUpperCase() === 'VIBE10') {
      setPromoApplied(true);
    } else {
      setPromoError('Invalid code. Try "VIBE10" for 10% archive member savings.');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!fullName.trim() || !email.trim() || !address.trim() || !city.trim()) {
      setFormError('Please fill in your name, email, street address, and city to place the order.');
      return;
    }

    setIsCheckingOut(true);
    setTimeout(() => {
      const order = placeOrder(`${address.trim()}, ${city.trim()}`, finalTotalUSD);
      setIsCheckingOut(false);
      setCompletedOrder(order);
    }, 800);
  };

  return (
    <section className="bg-[#e7e6e4] min-h-[75vh] py-12 sm:py-16 px-4 sm:px-8 border-b border-[#cfccc4]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#cfccc4]">
          <div>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black mb-4 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Continue Shopping</span>
            </button>
            <h1 className="font-editorial text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">
              SHOPPING BAG ({cartCount})
            </h1>
          </div>

          {wishlist.length > 0 && (
            <button
              onClick={() => navigate('/wishlist')}
              className="self-start sm:self-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black border border-black px-4 py-2.5 hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              <Heart size={14} />
              <span>Saved in Wishlist ({wishlist.length})</span>
            </button>
          )}
        </div>

        {/* Order Completed State */}
        {completedOrder ? (
          <div className="max-w-2xl mx-auto bg-[#e1e0dc] border border-[#cfccc4] p-8 sm:p-12 text-center mt-10">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full flex items-center justify-center mx-auto mb-5">
              <ShieldCheck size={30} />
            </div>
            <h2 className="font-editorial text-2xl sm:text-3xl font-black uppercase text-black">
              THANK YOU FOR YOUR ORDER
            </h2>
            <p className="text-sm text-neutral-700 mt-2">
              Order <strong>#{completedOrder.id}</strong> is confirmed for dispatch to{' '}
              <strong>{completedOrder.shippingAddress}</strong>.
            </p>
            <p className="text-base font-extrabold text-black mt-3">
              Total Paid: {formatPrice(completedOrder.totalUSD)}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors cursor-pointer"
              >
                View in Account
              </button>
              <button
                onClick={() => {
                  setCompletedOrder(null);
                  navigate('/');
                }}
                className="w-full sm:w-auto border border-black text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-widest px-8 py-3.5 transition-colors cursor-pointer"
              >
                Back to Store
              </button>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="text-center py-20 px-6 bg-[#dedcd7] border border-[#cfccc4] mt-10">
            <div className="w-16 h-16 rounded-full bg-[#d6d4ce] flex items-center justify-center text-neutral-600 mx-auto mb-4">
              <ShoppingBag size={28} />
            </div>
            <h2 className="font-editorial text-xl font-black uppercase text-black">
              Your Bag Is Empty
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-md mx-auto">
              You have not added any pieces yet. Explore our verified sneakers, hoodies, jackets, and knitwear.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.2em] px-8 py-3.5 transition-colors cursor-pointer"
              >
                Start Shopping
              </button>
              {wishlist.length > 0 && (
                <button
                  onClick={() => navigate('/wishlist')}
                  className="border border-black text-black hover:bg-black hover:text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 transition-colors cursor-pointer"
                >
                  Check Wishlist ({wishlist.length})
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-10 items-start">
            {/* Left Column: Shipping Progress & Bag Items */}
            <div className="lg:col-span-8 space-y-6">
              {/* Free Shipping Progress Meter */}
              <div className="bg-[#d6d4ce] border border-[#cfccc4] px-6 py-4">
                <div className="flex justify-between text-xs font-semibold text-neutral-800 mb-2">
                  {amountToFreeShipping > 0 ? (
                    <span>
                      Add <strong className="text-black">{formatPrice(amountToFreeShipping)}</strong> for Free Worldwide Delivery
                    </span>
                  ) : (
                    <span className="text-emerald-900 font-bold flex items-center gap-1.5">
                      <Check size={14} /> Qualified for Free Express Worldwide Shipping
                    </span>
                  )}
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#bbb8b0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-black transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Cart Item Rows */}
              <div className="divide-y divide-[#cfccc4] bg-[#e1e0dc] border border-[#cfccc4]">
                {cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                    className="p-4 sm:p-6 flex flex-col sm:flex-row gap-5"
                  >
                    <div
                      onClick={() => setActiveQuickView(item.product)}
                      className="w-24 h-28 sm:w-28 sm:h-32 bg-[#d6d4ce] shrink-0 overflow-hidden border border-[#cfccc4] cursor-pointer"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-600">
                              {item.product.brand || item.product.category}
                            </span>
                            <h2
                              onClick={() => setActiveQuickView(item.product)}
                              className="text-sm sm:text-base font-bold uppercase tracking-wider text-black hover:text-neutral-700 cursor-pointer"
                            >
                              {item.product.name}
                            </h2>
                          </div>
                          <button
                            onClick={() =>
                              removeFromCart(item.product.id, item.selectedSize, item.selectedColor)
                            }
                            className="text-neutral-600 hover:text-black p-1.5 transition-colors cursor-pointer"
                            title="Remove item"
                            aria-label={`Remove ${item.product.name}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-700 mt-2">
                          <span>
                            Size: <strong className="text-black">{item.selectedSize}</strong>
                          </span>
                          <span>•</span>
                          <span>
                            Color: <strong className="text-black">{item.selectedColor}</strong>
                          </span>
                          <span>•</span>
                          <span>Unit: {formatPrice(item.product.priceUSD)}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#cfccc4]/70">
                        <div className="flex items-center border border-neutral-400 bg-white/70">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity - 1
                              )
                            }
                            className="px-3 py-1.5 text-xs font-bold hover:bg-black hover:text-white transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className="px-4 text-xs font-bold text-black">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity + 1
                              )
                            }
                            className="px-3 py-1.5 text-xs font-bold hover:bg-black hover:text-white transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>

                        <span className="text-base font-extrabold text-black">
                          {formatPrice(item.product.priceUSD * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Order Summary & Checkout Form */}
            <aside className="lg:col-span-4 bg-[#dedcd7] border border-[#cfccc4] p-6 space-y-6 lg:sticky lg:top-28">
              <h2 className="font-editorial text-xl font-black uppercase tracking-tight text-black pb-4 border-b border-[#cfccc4]">
                Order Summary
              </h2>

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <label
                  htmlFor="promo-code"
                  className="block text-[11px] font-bold uppercase tracking-wider text-neutral-700"
                >
                  Promo Code (try VIBE10)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="VIBE10"
                    disabled={promoApplied}
                    className="flex-1 bg-white/80 border border-[#b8b5ad] px-3 py-2 text-xs uppercase text-black focus:outline-none focus:border-black disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={promoApplied}
                    className="bg-black text-white hover:bg-neutral-800 text-[11px] font-bold uppercase tracking-wider px-4 py-2 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {promoError && <p className="text-xs text-red-700">{promoError}</p>}
              </form>

              {/* Totals */}
              <div className="space-y-2 text-xs border-t border-b border-[#cfccc4] py-4">
                <div className="flex justify-between text-neutral-700">
                  <span>Subtotal</span>
                  <span className="font-bold text-black">{formatPrice(cartTotal)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-emerald-800 font-semibold">
                    <span>Member Promo (VIBE10 - 10%)</span>
                    <span>-{formatPrice(discountUSD)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-700">
                  <span>Estimated Shipping</span>
                  <span>
                    {shippingUSD === 0 ? (
                      <strong className="text-emerald-800">FREE</strong>
                    ) : (
                      formatPrice(shippingUSD)
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-black pt-3 border-t border-[#cfccc4]">
                  <span>Total</span>
                  <span>{formatPrice(finalTotalUSD)}</span>
                </div>
              </div>

              {/* Delivery Details & Checkout */}
              <form onSubmit={handleCheckout} className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-black">
                  Shipping Details
                </h3>

                {formError && (
                  <div className="bg-red-50 border border-red-300 text-red-900 px-3 py-2 text-xs">
                    {formError}
                  </div>
                )}

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Recipient full name"
                  required
                  className="w-full bg-white/80 border border-[#b8b5ad] px-3 py-2.5 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email for dispatch updates"
                  required
                  className="w-full bg-white/80 border border-[#b8b5ad] px-3 py-2.5 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                />
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address"
                  required
                  className="w-full bg-white/80 border border-[#b8b5ad] px-3 py-2.5 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City & postal code"
                  required
                  className="w-full bg-white/80 border border-[#b8b5ad] px-3 py-2.5 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                />

                <button
                  type="submit"
                  disabled={isCheckingOut}
                  className="w-full bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-[0.2em] py-4 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50 mt-2"
                >
                  {isCheckingOut ? (
                    <span>Processing Checkout...</span>
                  ) : (
                    <>
                      <span>Complete Order</span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              </form>

              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-600 uppercase tracking-wider">
                <ShieldCheck size={12} />
                <span>Encrypted 256-Bit SSL Checkout • Easy 15-Day Returns</span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};
