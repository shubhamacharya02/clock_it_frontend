import { createContext, useContext, useState, useEffect, ReactNode, createElement } from 'react';
import {
  api,
  getStoredToken,
  removeStoredToken,
  RecipeResponse,
  RecipeProductDiscoveryResponse,
  CartItemResponse,
  OrderResponse,
} from './api/client';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface UIStoreContextType {
  // Auth
  isLoggedIn: boolean;
  isAuthInitializing: boolean;
  user: UserProfile | null;
  authModalOpen: boolean;
  authMode: 'login' | 'signup';
  openAuth: (mode?: 'login' | 'signup') => void;
  closeAuth: () => void;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string, name?: string) => Promise<void>;
  logout: () => void;

  // Recipe & Products
  activeRecipe: RecipeResponse | null;
  discovery: RecipeProductDiscoveryResponse | null;
  processSearch: (input: string) => Promise<void>;
  processImageFile: (file: File) => Promise<void>;

  // Cart
  cart: { id: string; name: string; price: number; qty: number; image: string; unit: string; variant_id: string }[];
  addToCart: (variantId: string) => Promise<void>;
  updateQty: (itemId: string, qty: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;

  // Orders
  order: OrderResponse | null;
  placeOrder: (address: string) => Promise<void>;

  // Global State
  loading: boolean;
  error: string | null;
  setError: (err: string | null) => void;
}

const UIStoreContext = createContext<UIStoreContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthInitializing, setIsAuthInitializing] = useState(!!getStoredToken());
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  const [activeRecipe, setActiveRecipe] = useState<RecipeResponse | null>(null);
  const [discovery, setDiscovery] = useState<RecipeProductDiscoveryResponse | null>(null);

  const [backendCart, setBackendCart] = useState<CartItemResponse[]>([]);
  const [order, setOrder] = useState<OrderResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const syncCartFromBackend = (cartRes: any) => {
    if (cartRes?.items) {
      setBackendCart(cartRes.items);
    }
  };

  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      api.getMe()
        .then(usr => {
          setUser({ name: usr.full_name || usr.email.split('@')[0], email: usr.email, id: usr.id });
          setIsLoggedIn(true);
          api.getCart().then(syncCartFromBackend).catch(() => {});
        })
        .catch(() => {
          removeStoredToken();
          setIsLoggedIn(false);
          setUser(null);
        })
        .finally(() => {
          setIsAuthInitializing(false);
        });
    } else {
      setIsAuthInitializing(false);
    }
  }, []);

  const openAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuth = () => setAuthModalOpen(false);

  const login = async (email: string, pass: string) => {
    setLoading(true);
    setError(null);
    try {
      await api.login(email, pass);
      const usr = await api.getMe();
      setUser({ name: usr.full_name || usr.email.split('@')[0], email: usr.email, id: usr.id });
      setIsLoggedIn(true);
      closeAuth();
      const cartRes = await api.getCart();
      syncCartFromBackend(cartRes);
    } catch (err: any) {
      setError(err.message || 'Login failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (email: string, pass: string, name?: string) => {
    setLoading(true);
    setError(null);
    try {
      await api.signup(email, pass, name);
      await login(email, pass);
    } catch (err: any) {
      setError(err.message || 'Signup failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    removeStoredToken();
    setIsLoggedIn(false);
    setUser(null);
    setBackendCart([]);
    setOrder(null);
  };

  const processSearch = async (input: string) => {
    setLoading(true);
    setError(null);
    try {
      let recipeRes: RecipeResponse;
      const lower = input.toLowerCase();

      if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
        recipeRes = await api.processVideo(input);
      } else if (lower.startsWith('http://') || lower.startsWith('https://')) {
        recipeRes = await api.processUrl(input);
      } else {
        const textPayload = input.length < 35 
          ? `Detailed recipe for ${input} with full list of ingredients, exact quantities, units, and step by step cooking method.` 
          : input;
        recipeRes = await api.processText(input, textPayload);
      }

      setActiveRecipe(recipeRes);

      const discoveryRes = await api.discoverRecipeProducts(recipeRes.id);
      setDiscovery(discoveryRes);
    } catch (err: any) {
      setError(err.message || 'Failed to process recipe input.');
    } finally {
      setLoading(false);
    }
  };

  const processImageFile = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const recipeRes = await api.processImage(file);
      setActiveRecipe(recipeRes);

      const discoveryRes = await api.discoverRecipeProducts(recipeRes.id);
      setDiscovery(discoveryRes);
    } catch (err: any) {
      setError(err.message || 'Failed to process recipe image.');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (variantId: string) => {
    if (!isLoggedIn) {
      openAuth('login');
      return;
    }
    setLoading(true);
    try {
      const cartRes = await api.addCartItem(variantId, 1);
      syncCartFromBackend(cartRes);
    } catch (err: any) {
      setError(err.message || 'Failed to add item to cart.');
    } finally {
      setLoading(false);
    }
  };

  const updateQty = async (itemId: string, qty: number) => {
    setLoading(true);
    try {
      let cartRes: any;
      if (qty <= 0) {
        cartRes = await api.deleteCartItem(itemId);
      } else {
        cartRes = await api.updateCartItem(itemId, qty);
      }
      syncCartFromBackend(cartRes);
    } catch (err: any) {
      setError(err.message || 'Failed to update item quantity.');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (itemId: string) => {
    return updateQty(itemId, 0);
  };

  const placeOrder = async (address: string) => {
    if (!isLoggedIn) {
      openAuth('login');
      return;
    }
    setLoading(true);
    try {
      const orderRes = await api.checkoutCart();
      setOrder(orderRes);
      setActiveRecipe(null);
      const updatedCart = await api.getCart();
      syncCartFromBackend(updatedCart);
    } catch (err: any) {
      setError(err.message || 'Checkout failed.');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const cart = backendCart.map(item => ({
    id: item.id,
    name: item.product_name,
    price: Number(item.unit_price),
    qty: item.quantity,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=150&h=150&fit=crop&auto=format',
    unit: `${item.size} ${item.size_unit}`,
    variant_id: item.variant_id,
  }));

  const value: UIStoreContextType = {
    isLoggedIn,
    isAuthInitializing,
    user,
    authModalOpen,
    authMode,
    openAuth,
    closeAuth,
    login,
    signup,
    logout,
    activeRecipe,
    discovery,
    processSearch,
    processImageFile,
    cart,
    addToCart,
    updateQty,
    removeFromCart,
    order,
    placeOrder,
    loading,
    error,
    setError,
  };

  return createElement(UIStoreContext.Provider, { value }, children);
}

export function useApp() {
  const ctx = useContext(UIStoreContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
