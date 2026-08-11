"use client";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useAuth } from "./auth-context";
import {
  fetchCart,
  saveCart as saveCartToBackend,
  clearCart as clearCartOnBackend,
  CartItem,
} from "../lib/services/cartService";

export type { CartItem };

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem, callback?: () => void) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => Promise<void>;
  clearCartCompletely: () => void;
  updateQuantity: (id: string, quantity: number) => void;
  totalItems: number;
  syncCartWithBackend: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

// ─── localStorage helpers ────────────────────────────────────────────────────

const CART_KEY = "luxoro_cart";

function loadLocalCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveLocalCart(cart: CartItem[]) {
  if (typeof window !== "undefined") {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }
}

function clearLocalCart() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CART_KEY);
  }
}

// ─── Hook ────────────────────────────────────────────────────────────────────

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};

// ─── Provider ────────────────────────────────────────────────────────────────

export function CartProvider({ children }: { children: ReactNode }) {
  const { user, token, isLoading } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [previousUser, setPreviousUser] = useState<typeof user>(null);

  // Detect logout → clear local cart
  useEffect(() => {
    if (previousUser && !user) {
      setCart([]);
      clearLocalCart();
    }
    setPreviousUser(user);
  }, [user]);

  // Initialise cart when auth state resolves
  useEffect(() => {
    if (isLoading) return;

    const initCart = async () => {
      if (user && token) {
        try {
          const backendCart = await fetchCart(token);
          setCart(backendCart);
        } catch {
          // Backend unavailable — fall back to localStorage
          const localCart = loadLocalCart();
          setCart(localCart);

          if (localCart.length > 0) {
            try {
              await saveCartToBackend(token, localCart);
            } catch {
              /* sync failed silently */
            }
          }
        }
      } else {
        setCart(loadLocalCart());
      }
      setIsInitialized(true);
    };

    initCart();
  }, [user, token, isLoading]);

  // Persist cart whenever it changes (after initialisation)
  useEffect(() => {
    if (!isInitialized) return;

    if (user && token) {
      saveCartToBackend(token, cart).catch(() => saveLocalCart(cart));
    } else {
      saveLocalCart(cart);
    }
  }, [cart, user, token, isInitialized]);

  // ─── Actions ──────────────────────────────────────────────────────────────

  const addToCart = (item: CartItem, callback?: () => void) => {
    setCart((prev) => {
      const existing = prev.find(
        (i) => i.id === item.id && i.size === item.size
      );
      const updated = existing
        ? prev.map((i) =>
            i.id === item.id && i.size === item.size
              ? { ...i, quantity: i.quantity + item.quantity }
              : i
          )
        : [...prev, item];
      return updated;
    });

    if (callback) setTimeout(callback, 0);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const clearCart = async () => {
    setCart([]);
    saveLocalCart([]);
    if (user && token) {
      try {
        await clearCartOnBackend(token);
      } catch {
        /* don't block UI */
      }
    }
  };

  const clearCartCompletely = () => {
    setCart([]);
    clearLocalCart();
    if (user && token) {
      clearCartOnBackend(token).catch(() => {});
    }
  };

  const syncCartWithBackend = async () => {
    if (!user || !token) return;
    await saveCartToBackend(token, cart);
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        clearCartCompletely,
        updateQuantity,
        totalItems,
        syncCartWithBackend,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
