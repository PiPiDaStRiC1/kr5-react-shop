import { useCallback, useEffect, useMemo, useState } from 'react';
import { ShopContext } from './shopContext.js';

const CART_STORAGE_KEY = 'shop-project-cart-v1';
const WISHLIST_STORAGE_KEY = 'shop-project-wishlist-v1';
const VIEWED_STORAGE_KEY = 'shop-project-viewed-v1';
const MAX_VIEWED_PRODUCTS = 12;

function readProductIds(storageKey, limit = Infinity) {
  try {
    const storedValue = window.localStorage.getItem(storageKey);
    if (!storedValue) return [];

    const parsedValue = JSON.parse(storedValue);
    if (
      parsedValue.version !== 1 ||
      !Array.isArray(parsedValue.ids) ||
      !parsedValue.ids.every((id) => typeof id === 'string')
    ) {
      throw new Error('В сохранённых списках товаров неверный формат.');
    }

    return [...new Set(parsedValue.ids)].slice(0, limit);
  } catch (error) {
    console.error(`Не удалось восстановить список ${storageKey}.`, error);
    return [];
  }
}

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
  const [wishlistIds, setWishlistIds] = useState(() => readProductIds(WISHLIST_STORAGE_KEY));
  const [viewedProductIds, setViewedProductIds] = useState(() =>
    readProductIds(VIEWED_STORAGE_KEY, MAX_VIEWED_PRODUCTS),
  );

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

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify({ version: 1, ids: wishlistIds }),
      );
    } catch (error) {
      console.error('Не удалось сохранить вишлист в localStorage.', error);
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        VIEWED_STORAGE_KEY,
        JSON.stringify({ version: 1, ids: viewedProductIds }),
      );
    } catch (error) {
      console.error('Не удалось сохранить историю просмотров в localStorage.', error);
    }
  }, [viewedProductIds]);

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

  const toggleWishlist = useCallback((productId) => {
    setWishlistIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [productId, ...currentIds],
    );
  }, []);

  const rememberViewed = useCallback((productId) => {
    setViewedProductIds((currentIds) => {
      if (currentIds[0] === productId) return currentIds;
      return [
        productId,
        ...currentIds.filter((id) => id !== productId),
      ].slice(0, MAX_VIEWED_PRODUCTS);
    });
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const value = useMemo(
    () => ({
      cartItems,
      itemCount,
      wishlistIds,
      viewedProductIds,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      toggleWishlist,
      rememberViewed,
    }),
    [
      addItem,
      cartItems,
      clearCart,
      itemCount,
      rememberViewed,
      removeItem,
      setQuantity,
      toggleWishlist,
      viewedProductIds,
      wishlistIds,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
