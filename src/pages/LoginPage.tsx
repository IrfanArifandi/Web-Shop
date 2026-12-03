import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Heart,
  LogOut,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  User,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const LoginPage: React.FC = () => {
  const {
    user,
    orders,
    wishlist,
    cartCount,
    login,
    register,
    loginDemo,
    logout,
    navigate,
    formatPrice,
  } = useShop();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'login') {
      const res = login(email, password);
      if (!res.ok) {
        setError(res.error || 'Unable to sign in.');
      }
    } else {
      const res = register(name, email, password);
      if (!res.ok) {
        setError(res.error || 'Unable to create account.');
      }
    }
  };

  if (user) {
    return (
      <section className="bg-[#e7e6e4] min-h-[75vh] py-12 sm:py-16 px-4 sm:px-8 border-b border-[#cfccc4]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#cfccc4]">
            <div>
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black mb-4 cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Back to Store</span>
              </button>
              <h1 className="font-editorial text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">
                MEMBER ACCOUNT
              </h1>
              <p className="text-sm text-neutral-700 mt-1">
                Signed in as <strong className="text-black">{user.name}</strong> ({user.email}) • Member since {user.joinedAt}
              </p>
            </div>

            <button
              onClick={logout}
              className="self-start sm:self-auto inline-flex items-center gap-2 border border-black bg-transparent hover:bg-black hover:text-white text-black text-xs font-bold uppercase tracking-widest px-5 py-3 transition-colors cursor-pointer"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Account Quick Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-[#e1e0dc] border border-[#cfccc4] p-6 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center mb-4">
                  <User size={18} />
                </div>
                <h2 className="font-editorial text-lg font-bold uppercase text-black">
                  Profile Details
                </h2>
                <p className="text-xs text-neutral-700 mt-2">
                  {user.name}
                </p>
                <p className="text-xs text-neutral-600 mt-0.5">{user.email}</p>
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-700 mt-6 pt-4 border-t border-[#cfccc4]">
                Tier: Vibe Ware Archive Member
              </p>
            </div>

            <button
              onClick={() => navigate('/wishlist')}
              className="text-left bg-[#e1e0dc] border border-[#cfccc4] hover:border-black p-6 flex flex-col justify-between transition-colors cursor-pointer group"
            >
              <div>
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center mb-4">
                  <Heart size={18} />
                </div>
                <h2 className="font-editorial text-lg font-bold uppercase text-black">
                  Saved Wishlist ({wishlist.length})
                </h2>
                <p className="text-xs text-neutral-700 mt-2">
                  Review your saved sneakers, hoodies, and outerwear pieces.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-black mt-6 pt-4 border-t border-[#cfccc4] group-hover:translate-x-1 transition-transform">
                <span>Open Wishlist</span>
                <ArrowRight size={14} />
              </span>
            </button>

            <button
              onClick={() => navigate('/cart')}
              className="text-left bg-[#e1e0dc] border border-[#cfccc4] hover:border-black p-6 flex flex-col justify-between transition-colors cursor-pointer group"
            >
              <div>
                <div className="w-10 h-10 bg-black text-white flex items-center justify-center mb-4">
                  <ShoppingBag size={18} />
                </div>
                <h2 className="font-editorial text-lg font-bold uppercase text-black">
                  Shopping Bag ({cartCount})
                </h2>
                <p className="text-xs text-neutral-700 mt-2">
                  Manage items in your bag and complete your checkout.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-black mt-6 pt-4 border-t border-[#cfccc4] group-hover:translate-x-1 transition-transform">
                <span>Go to Bag</span>
                <ArrowRight size={14} />
              </span>
            </button>
          </div>

          {/* Order History */}
          <div className="mt-12">
            <h2 className="font-editorial text-xl sm:text-2xl font-black uppercase text-black mb-6">
              Order History ({orders.length})
            </h2>

            {orders.length === 0 ? (
              <div className="bg-[#dedcd7] border border-[#cfccc4] p-10 text-center">
                <Package size={28} className="mx-auto text-neutral-600 mb-3" />
                <p className="font-editorial text-base font-bold uppercase text-black">
                  No Orders Placed Yet
                </p>
                <p className="text-xs text-neutral-600 mt-1 max-w-md mx-auto">
                  When you complete an order in your shopping bag, confirmation and dispatch tracking will appear here.
                </p>
                <button
                  onClick={() => navigate('/')}
                  className="mt-6 bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-widest px-8 py-3 transition-colors cursor-pointer"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#e1e0dc] border border-[#cfccc4] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#cfccc4]">
                      <div>
                        <p className="text-sm font-black uppercase tracking-wider text-black">
                          Order #{order.id}
                        </p>
                        <p className="text-xs text-neutral-600 mt-0.5">
                          Placed on {order.date} • Ship to: {order.shippingAddress}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-block bg-black text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                          {order.status}
                        </span>
                        <p className="text-sm font-extrabold text-black mt-1.5">
                          {formatPrice(order.totalUSD)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4">
                      {order.items.map((item, idx) => (
                        <div key={`${item.product.id}-${idx}`} className="flex items-center gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-12 h-14 object-cover object-center bg-[#d6d4ce] border border-[#cfccc4]"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold uppercase text-black truncate">
                              {item.product.name}
                            </p>
                            <p className="text-[11px] text-neutral-600">
                              {item.selectedSize} • {item.selectedColor} • Qty {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#e7e6e4] min-h-[75vh] py-12 sm:py-16 px-4 sm:px-8 border-b border-[#cfccc4]">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-700 hover:text-black mb-8 cursor-pointer"
        >
          <ArrowLeft size={14} />
          <span>Back to Store</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Member Value */}
          <div className="lg:col-span-5">
            <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-black leading-[0.98]">
              VIBE WARE<br />
              MEMBER ACCESS
            </h1>
            <p className="text-sm text-neutral-700 mt-4 leading-relaxed max-w-md">
              Sign in or create an account to save your favorite footwear and apparel, manage your shopping bag, and track archive orders.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#cfccc4] pt-6">
              <div className="flex items-start gap-3">
                <Sparkles size={18} className="text-black shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-black">
                    Priority Seasonal Releases
                  </h2>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Early access to limited sneaker drops and Vibe Ware Atelier capsules.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Truck size={18} className="text-black shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-black">
                    Faster Checkout & Order Tracking
                  </h2>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Review order history and enjoy complimentary delivery on orders above $99.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="text-black shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-black">
                    Verified Authentic Guarantee
                  </h2>
                  <p className="text-xs text-neutral-600 mt-0.5">
                    Every piece is authenticated and backed by 15-day complimentary returns.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sign In / Create Account Card */}
          <div className="lg:col-span-7 bg-[#e1e0dc] border border-[#cfccc4] p-6 sm:p-10 shadow-sm">
            {/* Mode Switcher */}
            <div className="grid grid-cols-2 border border-[#cfccc4] bg-[#dedcd7] p-1 mb-8">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`py-2.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-black text-white' : 'text-neutral-700 hover:text-black'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError(null);
                }}
                className={`py-2.5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                  mode === 'register' ? 'bg-black text-white' : 'text-neutral-700 hover:text-black'
                }`}
              >
                Create Account
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-6 bg-red-50 border border-red-300 text-red-900 px-4 py-3 text-xs font-medium"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === 'register' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-bold uppercase tracking-wider text-black mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Irfan Pratama"
                    required
                    className="w-full bg-white/80 border border-[#b8b5ad] px-4 py-3 text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-bold uppercase tracking-wider text-black mb-2"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-white/80 border border-[#b8b5ad] px-4 py-3 text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-bold uppercase tracking-wider text-black mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === 'register' ? 'Minimum 6 characters' : 'Enter your password'}
                    required
                    minLength={6}
                    className="w-full bg-white/80 border border-[#b8b5ad] px-4 py-3 pr-11 text-sm text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600 hover:text-black p-1 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-[0.2em] py-4 flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <span>{mode === 'login' ? 'Sign In to Vibe Ware' : 'Create Member Account'}</span>
                <ArrowRight size={15} />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-[#cfccc4] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-neutral-600">
                Want to preview member features immediately?
              </span>
              <button
                type="button"
                onClick={loginDemo}
                className="text-xs font-bold uppercase tracking-wider text-black border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                Use Demo Member Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
