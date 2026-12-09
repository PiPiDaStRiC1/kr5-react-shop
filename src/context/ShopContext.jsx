import { useCallback, useEffect, useMemo, useState } from 'react';
import { ShopContext } from './shopContext.js';

const CART_STORAGE_KEY = 'shop-project-cart-v1';

function readCart() {
  try {
    const storedValue = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!storedValue) return [];

    const parsedValue = JSON.parse(storedValue);
    if (parsedValue.version !== 1 || !Array.isArray(parsedValue.items)) {
      throw new Error('В сохранённых данных корзины неверный формат.');
    }

    return parsedValue.items.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );
  } catch (error) {
    console.error('Не удалось восстановить корзину из localStorage.', error);
    return [];
  }
}

export function ShopProvider({ children }) {
  const [cartItems, setCartItems] = useState(readCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify({ version: 1, items: cartItems }),
      );
    } catch (error) {
      console.error('Не удалось сохранить корзину в localStorage.', error);
    }
  }, [cartItems]);

  const addItem = useCallback((productId) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === productId);
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentItems, { id: productId, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((productId, quantity) => {
    if (!Number.isInteger(quantity) || quantity < 1) return;

    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== productId));
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo(
    () => ({
      cartItems,
      itemCount,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
    }),
    [addItem, cartItems, clearCart, itemCount, removeItem, setQuantity],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
