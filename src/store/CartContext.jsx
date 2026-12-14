// Контекст корзины (самостоятельная доработка КР №5).
// Состояние корзины и избранного живёт здесь и сохраняется в localStorage.

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CART_KEY = 'rakurs-spa-cart';
const FAVORITES_KEY = 'rakurs-spa-favorites';
const PROMO_CODE = 'RAKURS10';
const PROMO_DISCOUNT = 0.1;

function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStorage(CART_KEY));
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITES_KEY));
  const [promo, setPromo] = useState('');

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const value = useMemo(() => {
    function addToCart(id) {
      setItems((prev) => {
        const existing = prev.find((item) => item.id === id);
        if (existing) {
          return prev.map((item) => (item.id === id ? { id, quantity: item.quantity + 1 } : item));
        }
        return [...prev, { id, quantity: 1 }];
      });
    }

    function setQuantity(id, quantity) {
      if (quantity <= 0) {
        removeFromCart(id);
        return;
      }
      setItems((prev) => prev.map((item) => (item.id === id ? { id, quantity } : item)));
    }

    function removeFromCart(id) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }

    function clearCart() {
      setItems([]);
      setPromo('');
    }

    function toggleFavorite(id) {
      setFavorites((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    }

    function applyPromo(code) {
      setPromo(code.trim().toUpperCase());
    }

    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const promoValid = promo === PROMO_CODE;

    return {
      items,
      favorites,
      promo,
      promoValid,
      promoCode: PROMO_CODE,
      count,
      addToCart,
      setQuantity,
      removeFromCart,
      clearCart,
      toggleFavorite,
      applyPromo
    };
  }, [items, favorites, promo]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart должен использоваться внутри CartProvider');
  }
  return context;
}

export const PROMO = { code: PROMO_CODE, discount: PROMO_DISCOUNT };
