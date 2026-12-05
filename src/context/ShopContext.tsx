import React, { createContext, useContext, useState, useEffect } from 'react';
import { ProductRow } from '../types/database';
import { SAMPLE_PRODUCTS, CategorySlug } from '../data/sampleProducts';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { supabaseCouponService, supabaseOrderService, supabaseProfileService } from '../services/supabaseService';

export type Product = ProductRow;

export interface CartItem {
  id: string; // unique item id (productId-size-color)
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  tier: string;
  memberSince: string;
  phone: string;
  shippingAddress: {
    address1: string;
    city: string;
    postalCode: string;
    country: string;
  };
  sizingPreference: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
  status: 'Processing' | 'Preparing Shipment' | 'Dispatched' | 'Delivered';
  shippingMethod: string;
  trackingNumber: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    postal: string;
    country: string;
  };
}

export type PageName = 
  | 'home' 
  | 'shop' 
  | 'product-details' 
  | 'category' 
  | 'cart' 
  | 'wishlist' 
  | 'login' 
  | 'register' 
  | 'checkout' 
  | 'account' 
  | 'orders' 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms';

interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'error';
}

interface ShopContextType {
  // Navigation
  currentPage: PageName;
  navigateTo: (page: PageName, params?: { productId?: string; categorySlug?: string }) => void;
  selectedProductId: string;
  selectedCategorySlug: string;
  
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, size: string, color: string, quantity?: number) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  cartSubtotal: number;
  cartTotalCount: number;
  appliedPromo: { code: string; discountPercent: number } | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  
  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
  
  // Auth & Profile
  user: UserProfile | null;
  loginUser: (email: string, name?: string) => void;
  logoutUser: () => void;
  registerUser: (userData: Partial<UserProfile> & { email: string; name: string }) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  
  // Orders
  orders: OrderRecord[];
  createOrder: (orderData: Omit<OrderRecord, 'id' | 'orderNumber' | 'date'>) => OrderRecord;
  
  // UI states
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSizeGuideOpen: boolean;
  setIsSizeGuideOpen: (open: boolean) => void;
  
  // Currency
  currency: 'INR' | 'USD';
  setCurrency: (c: 'INR' | 'USD') => void;
  toggleCurrency: () => void;
  formatPrice: (amountUSD: number) => string;

  // Supabase Connection Status
  isSupabaseLive: boolean;

  // Toasts
  toasts: ToastMessage[];
  showToast: (title: string, description?: string, type?: 'success' | 'info' | 'error') => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-901',
  name: 'Julian Vane',
  email: 'j.vane@noir-archive.studio',
  tier: 'NOIR ARCHIVE VIP // TIER II',
  memberSince: 'March 2025',
  phone: '+1 (212) 555-0199',
  shippingAddress: {
    address1: '483 Broadway, Floor 4',
    city: 'New York, NY',
    postalCode: '10013',
    country: 'United States',
  },
  sizingPreference: 'L / Wide Cut',
};

const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'ord-8831',
    orderNumber: 'TDO-992140',
    date: 'Oct 28, 2026',
    items: [
      {
        id: 'drip-01-L-Obsidian',
        product: SAMPLE_PRODUCTS[0],
        size: 'L',
        color: 'Obsidian Black',
        quantity: 1,
      },
      {
        id: 'drip-05-L-Obsidian',
        product: SAMPLE_PRODUCTS[4],
        size: 'L',
        color: 'Obsidian Black',
        quantity: 2,
      },
    ],
    subtotal: 1000,
    shippingFee: 0,
    discount: 100,
    total: 900,
    status: 'Delivered',
    shippingMethod: 'Complimentary Express Courier',
    trackingNumber: 'DHL-EX-992184102',
    shippingAddress: {
      name: 'Julian Vane',
      address: '483 Broadway, Floor 4',
      city: 'New York, NY',
      postal: '10013',
      country: 'United States',
    },
  },
  {
    id: 'ord-8812',
    orderNumber: 'TDO-981142',
    date: 'Sep 14, 2026',
    items: [
      {
        id: 'drip-02-L-Pitch',
        product: SAMPLE_PRODUCTS[1],
        size: 'L',
        color: 'Pitch Black',
        quantity: 1,
      },
    ],
    subtotal: 290,
    shippingFee: 15,
    discount: 0,
    total: 305,
    status: 'Delivered',
    shippingMethod: 'Standard Armored Ground',
    trackingNumber: 'FDX-EXP-88147221',
    shippingAddress: {
      name: 'Julian Vane',
      address: '483 Broadway, Floor 4',
      city: 'New York, NY',
      postal: '10013',
      country: 'United States',
    },
  },
];

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageName>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('prod-ts-01');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string>('oversized-t-shirts');

  const [cart, setCart] = useState<CartItem[]>(() => {
    return [
      {
        id: 'prod-ts-01-L-Obsidian',
        product: SAMPLE_PRODUCTS[0],
        size: 'L',
        color: 'Obsidian Black',
        quantity: 1,
      },
    ];
  });

  const [wishlist, setWishlist] = useState<Product[]>(() => {
    return [SAMPLE_PRODUCTS[1], SAMPLE_PRODUCTS[3]];
  });

  const [user, setUser] = useState<UserProfile | null>(DEFAULT_USER);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountPercent: number } | null>(null);

  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const isSupabaseLive = isSupabaseConfigured();

  // Listen to Supabase Auth state if configured
  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        supabaseProfileService.getProfile(session.user.id).then((profile) => {
          if (profile) {
            setUser({
              id: profile.id,
              name: profile.full_name || 'VIP Member',
              email: profile.email,
              tier: profile.tier,
              memberSince: new Date(profile.created_at).toLocaleDateString(),
              phone: profile.phone || '',
              shippingAddress: {
                address1: 'Primary Address',
                city: 'City',
                postalCode: '10001',
                country: 'India',
              },
              sizingPreference: profile.sizing_preference,
            });
          }
        });
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const profile = await supabaseProfileService.getProfile(session.user.id);
        if (profile) {
          setUser({
            id: profile.id,
            name: profile.full_name || 'VIP Member',
            email: profile.email,
            tier: profile.tier,
            memberSince: new Date(profile.created_at).toLocaleDateString(),
            phone: profile.phone || '',
            shippingAddress: {
              address1: 'Primary Address',
              city: 'City',
              postalCode: '10001',
              country: 'India',
            },
            sizingPreference: profile.sizing_preference,
          });
        }
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const toggleCurrency = () => {
    setCurrency((prev) => {
      const next = prev === 'INR' ? 'USD' : 'INR';
      showToast('Currency Updated', `Switched active display currency to ${next} (${next === 'INR' ? '₹' : '$'}).`);
      return next;
    });
  };

  const formatPrice = (amountUSD: number): string => {
    if (currency === 'USD') {
      return `$${amountUSD % 1 === 0 ? amountUSD : amountUSD.toFixed(2)}`;
    }
    // Realistic Indian streetwear conversion matching screenshot (₹999, ₹350, ₹1,299)
    if (amountUSD <= 6) return '₹350';
    if (amountUSD <= 15) return '₹999';
    if (amountUSD <= 35) return '₹1,299';
    if (amountUSD <= 65) return '₹1,499';
    if (amountUSD <= 100) return '₹1,999';
    if (amountUSD <= 150) return '₹2,499';
    if (amountUSD <= 200) return '₹3,499';
    return `₹${Math.round(amountUSD * 20).toLocaleString('en-IN')}`;
  };

  // Sync scroll on page change
  const navigateTo = (page: PageName, params?: { productId?: string; categorySlug?: string }) => {
    if (params?.productId) {
      setSelectedProductId(params.productId);
    }
    if (params?.categorySlug) {
      setSelectedCategorySlug(params.categorySlug);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (title: string, description?: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 3800);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product: Product, size: string, color: string, quantity = 1) => {
    if (!product.is_available || product.total_stock <= 0) {
      showToast('Piece Unavailable', `${product.name} is currently archived and sold out.`, 'error');
      return;
    }

    const availableStock = product.size_stock?.[size] ?? 0;
    if (availableStock <= 0) {
      showToast('Size Sold Out', `Size ${size} for ${product.name} is out of stock. Join waitlist for restock alert.`, 'error');
      return;
    }

    const cartItemId = `${product.id}-${size}-${color}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        const newQty = Math.min(availableStock, existing.quantity + quantity);
        if (newQty === existing.quantity && existing.quantity >= availableStock) {
          showToast('Stock Limit Reached', `Only ${availableStock} units available in size ${size}.`, 'info');
          return prev;
        }
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: newQty } : item
        );
      }
      return [...prev, { id: cartItemId, product, size, color, quantity: Math.min(availableStock, quantity) }];
    });
    showToast(`Added to Bag`, `${product.name} — Size ${size}`);
    setIsCartDrawerOpen(true);
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast(`Item removed from bag`, undefined, 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartSubtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartTotalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const applyPromoCode = (code: string): { success: boolean; message: string } => {
    const clean = code.trim().toUpperCase();
    if (clean === 'DRIP10') {
      setAppliedPromo({ code: 'DRIP10', discountPercent: 10 });
      showToast('10% VIP Privilege Applied', 'Code DRIP10 activated');
      return { success: true, message: '10% discount applied.' };
    }
    if (clean === 'FIRSTVIP') {
      setAppliedPromo({ code: 'FIRSTVIP', discountPercent: 15 });
      showToast('15% First Drop Privilege Applied', 'Code FIRSTVIP activated');
      return { success: true, message: '15% discount applied.' };
    }
    if (clean === 'SILVER20' || clean === 'NOIR20') {
      setAppliedPromo({ code: clean, discountPercent: 20 });
      showToast('20% Collector Privilege Applied', `Code ${clean} activated`);
      return { success: true, message: '20% discount applied.' };
    }
    if (isSupabaseConfigured()) {
      supabaseCouponService.validateCoupon(code, cartSubtotal).then((res) => {
        if (res.isValid && res.discountPercent) {
          setAppliedPromo({ code: clean, discountPercent: res.discountPercent });
          showToast('Privilege Code Applied', res.message);
        }
      });
    }
    return { success: false, message: 'Invalid or expired promotional code. Try DRIP10, FIRSTVIP or SILVER20.' };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast('Promotional code removed', undefined, 'info');
  };

  const toggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      showToast('Removed from Wishlist', product.name, 'info');
    } else {
      setWishlist((prev) => [...prev, product]);
      showToast('Saved to Wishlist', product.name, 'success');
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((p) => p.id === productId);
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((p) => p.id !== productId));
    showToast('Removed from Wishlist', undefined, 'info');
  };

  const loginUser = (email: string, name = 'Julian Vane') => {
    setUser({
      ...DEFAULT_USER,
      email,
      name,
    });
    showToast('Signed In', `Welcome back, ${name}`);
  };

  const logoutUser = () => {
    if (isSupabaseConfigured()) {
      supabase.auth.signOut().catch(() => {});
    }
    setUser(null);
    showToast('Signed Out', 'You have been disconnected from your session', 'info');
  };

  const registerUser = (userData: Partial<UserProfile> & { email: string; name: string }) => {
    const newUser: UserProfile = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: userData.name,
      email: userData.email,
      tier: 'NOIR REGISTRY // MEMBER',
      memberSince: 'Today',
      phone: userData.phone || '+1 (555) 012-3456',
      shippingAddress: userData.shippingAddress || {
        address1: '100 Studio Way',
        city: 'Tokyo',
        postalCode: '150-0001',
        country: 'Japan',
      },
      sizingPreference: userData.sizingPreference || 'M / Boxy Cut',
    };
    setUser(newUser);
    showToast('Account Created', `Welcome to THE DRIP OFF NOIR registry.`);
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    if (!user) return;
    setUser({ ...user, ...updates });
    showToast('Profile Updated', 'Your customer credentials have been saved.');
  };

  const createOrder = (orderData: Omit<OrderRecord, 'id' | 'orderNumber' | 'date'>): OrderRecord => {
    const orderNumber = `TDO-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder: OrderRecord = {
      ...orderData,
      id: `ord-${Date.now().toString().slice(-4)}`,
      orderNumber,
      date: 'Just now',
    };
    setOrders((prev) => [newOrder, ...prev]);

    // Asynchronously record into Supabase PostgreSQL when connected
    if (isSupabaseConfigured()) {
      supabaseOrderService.createOrder({
        userId: user?.id,
        orderNumber,
        items: orderData.items.map((it) => ({
          productId: it.product.id,
          productName: it.product.name,
          sku: it.product.sku,
          size: it.size,
          color: it.color,
          price: it.product.price,
          quantity: it.quantity,
          imageUrl: it.product.images[0],
        })),
        subtotal: orderData.subtotal,
        shippingFee: orderData.shippingFee,
        discountAmount: orderData.discount,
        taxAmount: Math.round(orderData.subtotal * 0.05),
        total: orderData.total,
        currency: currency,
        shippingAddress: {
          fullName: orderData.shippingAddress.name,
          phone: user?.phone || '+91 9876543210',
          addressLine1: orderData.shippingAddress.address,
          city: orderData.shippingAddress.city,
          postalCode: orderData.shippingAddress.postal,
          country: orderData.shippingAddress.country,
        },
        paymentMethod: 'cod',
        couponCode: appliedPromo?.code,
      }).catch((err) => console.warn('Supabase order creation sync:', err));
    }

    clearCart();
    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        navigateTo,
        selectedProductId,
        selectedCategorySlug,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        cartSubtotal,
        cartTotalCount,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        wishlist,
        toggleWishlist,
        isInWishlist,
        removeFromWishlist,
        user,
        loginUser,
        logoutUser,
        registerUser,
        updateUserProfile,
        orders,
        createOrder,
        isSearchOpen,
        setIsSearchOpen,
        isSizeGuideOpen,
        setIsSizeGuideOpen,
        currency,
        setCurrency,
        toggleCurrency,
        formatPrice,
        isSupabaseLive,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
