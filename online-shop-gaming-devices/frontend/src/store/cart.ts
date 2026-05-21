/**
 * Store корзины
 * Управление состоянием корзины покупок
 * Автор: А.С. Испирян
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Product } from '../types';

export interface CartItem {
  product: Product;
  quantity: number;
}

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref<CartItem[]>([]);

  // Загрузка из localStorage при инициализации
  const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      items.value = JSON.parse(savedCart);
    }
  };

  // Сохранение в localStorage
  const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(items.value));
  };

  // Getters
  const cartCount = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const cartTotal = computed(() => {
    return items.value.reduce((total, item) => total + item.product.price * item.quantity, 0);
  });

  const isInCart = (productId: string) => {
    return items.value.some((item) => item.product.id === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = items.value.find((item) => item.product.id === productId);
    return item ? item.quantity : 0;
  };

  // Actions
  const addToCart = (product: Product, quantity: number = 1) => {
    const existingItem = items.value.find((item) => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      items.value.push({
        product,
        quantity,
      });
    }

    saveCart();
  };

  const removeFromCart = (productId: string) => {
    items.value = items.value.filter((item) => item.product.id !== productId);
    saveCart();
  };

  const updateQuantity = (productId: string, quantity: number) => {
    const item = items.value.find((item) => item.product.id === productId);

    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else {
        item.quantity = quantity;
        saveCart();
      }
    }
  };

  const incrementQuantity = (productId: string) => {
    const item = items.value.find((item) => item.product.id === productId);
    if (item) {
      item.quantity++;
      saveCart();
    }
  };

  const decrementQuantity = (productId: string) => {
    const item = items.value.find((item) => item.product.id === productId);
    if (item) {
      if (item.quantity > 1) {
        item.quantity--;
        saveCart();
      } else {
        removeFromCart(productId);
      }
    }
  };

  const clearCart = () => {
    items.value = [];
    localStorage.removeItem('cart');
  };

  // Инициализация
  loadCart();

  return {
    // State
    items,
    // Getters
    cartCount,
    cartTotal,
    isInCart,
    getItemQuantity,
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
  };
});
