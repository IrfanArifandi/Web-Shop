import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type {
  Product,
  CartItem,
  Currency,
  CurrencyConfig,
  PageRoute,
  UserAccount,
  OrderRecord,
} from '../types';
import { PRODUCTS } from '../data/products';

interface StoredAccount extends UserAccount {
  password: string;
}

interface ShopContextType {
  cart: CartItem[];
  wishlist: string[];
  currency: Currency;
  currentPath: PageRoute;
  user: UserAccount | null;
  orders: OrderRecord[];
  isSearchOpen: boolean;
  searchQuery: string;
  selectedCategory: string;
  activeQuickView: Product | null;
  toastMessage: string | null;
  navigate: (path: PageRoute) => void;
  navigateToCategory: (cat: string) => void;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateQuantity: (productId: string, size: string, color: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  setCurrency: (currency: Currency) => void;
  setIsSearchOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (cat: string) => void;
  setActiveQuickView: (product: Product | null) => void;
  showToast: (msg: string) => void;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  loginDemo: () => void;
  logout: () => void;
  placeOrder: (shippingAddress: string, totalUSD: number) => OrderRecord;
  cartTotal: number;
  cartCount: number;
  formatPrice: (amountUSD: number) => string;
}

const CURRENCIES: Record<Currency, CurrencyConfig> = {
  USD: {
    code: 'USD',
    symbol: '$',
    rate: 1,
    format: (amt) => `$${amt.toFixed(2)}`,
  },
  IDR: {
    code: 'IDR',
    symbol: 'Rp',
    rate: 16000,
    format: (amt) => `Rp ${Math.round(amt * 16000).toLocaleString('id-ID')}`,
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    rate: 0.92,
    format: (amt) => `€${(amt * 0.92).toFixed(2)}`,
  },
};

const VALID_ROUTES: PageRoute[] = ['/', '/login', '/wishlist', '/cart'];

function normalizePath(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.includes(clean as PageRoute) ? (clean as PageRoute) : '/';
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('vibeware_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('vibeware_wishlist');
      return saved ? JSON.parse(saved) : ['gazu-01', 'gazu-05'];
    } catch {
      return ['gazu-01', 'gazu-05'];
    }
  });

  const [user, setUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('vibeware_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('vibeware_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currency, setCurrency] = useState<Currency>('USD');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeQuickView, setActiveQuickView] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('vibeware_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('vibeware_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('vibeware_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('vibeware_user');
      }
    } catch (e) {
      console.error(e);
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('vibeware_orders', JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  }, []);

  const navigate = useCallback((path: PageRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToCategory = useCallback((cat: string) => {
    setSelectedCategory(cat);
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      setTimeout(() => {
        document.getElementById('best-of-vibeware')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('best-of-vibeware')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const addToCart = (product: Product, size?: string, color?: string, quantity = 1) => {
    const chosenSize = size || product.sizes[0] || 'M';
    const chosenColor = color || product.colors[0]?.name || 'Standard';

    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === chosenSize &&
          item.selectedColor === chosenColor
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = { ...next[existingIdx], quantity: next[existingIdx].quantity + quantity };
        return next;
      }

      return [
        ...prev,
        {
          product,
          selectedSize: chosenSize,
          selectedColor: chosenColor,
          quantity,
        },
      ];
    });

    showToast(`Added "${product.name}" to bag`);
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === size &&
            item.selectedColor === color
          )
      )
    );
  };

  const updateQuantity = (productId: string, size: string, color: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (
          item.product.id === productId &&
          item.selectedSize === size &&
          item.selectedColor === color
        ) {
          return { ...item, quantity: qty };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const isSaved = wishlist.includes(productId);
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (isSaved) {
      setWishlist((prev) => prev.filter((id) => id !== productId));
      showToast('Removed from wishlist');
    } else {
      setWishlist((prev) => [...prev, productId]);
      showToast(`Added "${prod?.name || 'Item'}" to wishlist`);
    }
  };

  const getStoredAccounts = (): StoredAccount[] => {
    try {
      const raw = localStorage.getItem('vibeware_accounts');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const register = (name: string, email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = name.trim();
    if (!trimmedName || !trimmedEmail || password.length < 6) {
      return { ok: false, error: 'Name, valid email, and password (min 6 characters) are required.' };
    }

    const accounts = getStoredAccounts();
    if (accounts.some((acc) => acc.email === trimmedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }

    const newAccount: StoredAccount = {
      id: `vw-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      password,
      joinedAt: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    };

    localStorage.setItem('vibeware_accounts', JSON.stringify([...accounts, newAccount]));
    const { password: _pwd, ...publicUser } = newAccount;
    setUser(publicUser);
    showToast(`Welcome to Vibe Ware, ${publicUser.name}`);
    return { ok: true };
  };

  const login = (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail || !password) {
      return { ok: false, error: 'Please enter both email and password.' };
    }

    const accounts = getStoredAccounts();
    const found = accounts.find((acc) => acc.email === trimmedEmail);
    if (!found) {
      return { ok: false, error: 'Account not found. Create an account or use Demo Login.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }

    const { password: _pwd, ...publicUser } = found;
    setUser(publicUser);
    showToast(`Signed in as ${publicUser.name}`);
    return { ok: true };
  };

  const loginDemo = () => {
    const demoUser: UserAccount = {
      id: 'vw-demo',
      name: 'Alex Mercer',
      email: 'member@vibeware.studio',
      joinedAt: 'Dec 2026',
    };
    setUser(demoUser);
    showToast('Signed in with Vibe Ware Member Demo');
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out of Vibe Ware');
  };

  const placeOrder = (shippingAddress: string, totalUSD: number): OrderRecord => {
    const record: OrderRecord = {
      id: `VW-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: [...cart],
      totalUSD,
      shippingAddress,
      status: 'Confirmed • Preparing Dispatch',
    };
    setOrders((prev) => [record, ...prev]);
    setCart([]);
    showToast(`Order #${record.id} confirmed`);
    return record;
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.priceUSD * item.quantity,
    0
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const formatPrice = (amountUSD: number) => {
    return CURRENCIES[currency].format(amountUSD);
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        currency,
        currentPath,
        user,
        orders,
        isSearchOpen,
        searchQuery,
        selectedCategory,
        activeQuickView,
        toastMessage,
        navigate,
        navigateToCategory,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        setCurrency,
        setIsSearchOpen,
        setSearchQuery,
        setSelectedCategory,
        setActiveQuickView,
        showToast,
        login,
        register,
        loginDemo,
        logout,
        placeOrder,
        cartTotal,
        cartCount,
        formatPrice,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within ShopProvider');
  return context;
};
