import React, { useState, useEffect } from 'react';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Navbar: React.FC = () => {
  const {
    cartCount,
    wishlist,
    user,
    currentPath,
    navigate,
    navigateToCategory,
    setIsSearchOpen,
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'MEN', cat: 'Men' },
    { label: 'WOMEN', cat: 'Women' },
    { label: 'KIDS', cat: 'Kids' },
    { label: 'BEAUTY', cat: 'All' },
  ];

  const handleNavClick = (cat: string) => {
    setMobileMenuOpen(false);
    navigateToCategory(cat);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#e1e0dc]/95 backdrop-blur-md shadow-xs py-3'
            : 'bg-[#e1e0dc] py-4 md:py-6'
        } px-4 sm:px-8 border-b border-[#d4d1ca]`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 relative">
          {/* Mobile Hamburger & Desktop Left Links */}
          <div className="flex items-center gap-4 lg:gap-6 md:justify-self-start">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-black p-1 hover:opacity-75 focus:outline-none"
              aria-label="Open mobile menu"
            >
              <Menu size={22} />
            </button>

            <nav className="hidden md:flex items-center md:gap-4 lg:gap-8 text-[11px] lg:text-[12px] font-semibold tracking-widest uppercase">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link.cat)}
                  className="group relative text-neutral-800 hover:text-black transition-colors py-1 cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-black transition-all duration-200 group-hover:w-full"></span>
                </button>
              ))}
            </nav>
          </div>

          {/* Center Brand Logo: VIBE WARE */}
          <div className="text-center md:justify-self-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-editorial text-base sm:text-2xl md:text-xl lg:text-3xl xl:text-4xl font-black tracking-tight text-black inline-block select-none transform hover:scale-102 transition-transform whitespace-nowrap"
            >
              VIBE WARE
            </a>
          </div>

          {/* Right Action Icons & Labels */}
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-neutral-800 md:justify-self-end shrink-0">
            {/* Search */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-1.5 hover:text-black transition-colors cursor-pointer group"
              title="Search collection"
            >
              <Search size={16} className="group-hover:scale-110 transition-transform" />
              <span className="hidden lg:inline">SEARCH</span>
            </button>

            {/* Login / Account */}
            <button
              onClick={() => navigate('/login')}
              className={`flex items-center gap-1.5 hover:text-black transition-colors cursor-pointer group ${
                currentPath === '/login' ? 'text-black underline underline-offset-4' : ''
              }`}
              title={user ? 'Member Account' : 'Sign In'}
              aria-label={user ? 'Member Account' : 'Sign In'}
            >
              <User size={16} className="group-hover:scale-110 transition-transform" />
              <span className="hidden lg:inline">{user ? user.name.split(' ')[0].toUpperCase() : 'LOGIN'}</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => navigate('/wishlist')}
              className={`flex items-center gap-2 hover:text-black transition-colors cursor-pointer group relative ${
                currentPath === '/wishlist' ? 'text-black underline underline-offset-4' : ''
              }`}
              title="Wishlist"
            >
              <Heart
                size={16}
                className={`${
                  wishlist.length > 0 ? 'fill-black stroke-black' : ''
                } group-hover:scale-110 transition-transform`}
              />
              <span className="hidden lg:inline">WISHLIST</span>
              {wishlist.length > 0 && (
                <span className="inline-flex items-center justify-center bg-black text-white text-[9px] w-4 h-4 rounded-full font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart with Live Count */}
            <button
              onClick={() => navigate('/cart')}
              className={`flex items-center gap-1.5 sm:gap-2 hover:text-black transition-colors cursor-pointer group relative px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full transition-all ${
                currentPath === '/cart'
                  ? 'bg-black text-white hover:text-white'
                  : 'bg-black/5 hover:bg-black/10'
              }`}
              title="Cart"
            >
              <ShoppingBag size={15} className="group-hover:scale-110 transition-transform" />
              <span>
                CART <span className="font-bold">({cartCount})</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
          <div className="relative w-4/5 max-w-xs bg-[#e1e0dc] h-full shadow-2xl p-6 flex flex-col justify-between z-10 animate-in slide-in-from-left duration-300">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-neutral-300">
                <span className="font-editorial text-2xl font-black">VIBE WARE</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 hover:bg-black/10 rounded-full"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-4 text-sm font-semibold tracking-widest uppercase">
                {navLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.cat)}
                    className="text-left py-2 hover:text-neutral-500 transition-colors border-b border-neutral-200/60"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-300 flex flex-col gap-3 text-xs tracking-wider uppercase">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="flex items-center gap-3 py-2 cursor-pointer"
              >
                <Search size={16} /> SEARCH ARCHIVE
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login');
                }}
                className="flex items-center gap-3 py-2 cursor-pointer"
              >
                <User size={16} /> {user ? `${user.name.toUpperCase()} (ACCOUNT)` : 'LOGIN / ACCOUNT'}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/wishlist');
                }}
                className="flex items-center gap-3 py-2 cursor-pointer"
              >
                <Heart size={16} /> WISHLIST ({wishlist.length})
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/cart');
                }}
                className="flex items-center gap-3 py-2 cursor-pointer"
              >
                <ShoppingBag size={16} /> CART ({cartCount})
              </button>
              <p className="text-[10px] text-neutral-500 pt-4">
                © 2026 VIBE WARE STUDIOS. ALL RIGHTS RESERVED.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
