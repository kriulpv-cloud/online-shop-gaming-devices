/**
 * Store товаров
 * Управление состоянием товаров и фильтрации
 * Автор: А.С. Испирян
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { productService } from '../services/product.service';
import { favoriteService } from '../services/favorite.service';
import type { Product, ProductFilters } from '../types';

export const useProductsStore = defineStore('products', () => {
  // State
  const products = ref<Product[]>([]);
  const favorites = ref<Product[]>([]);
  const currentProduct = ref<Product | null>(null);
  const loading = ref(false);
  const error = ref('');

  // Filters
  const filters = ref<ProductFilters>({
    category: '',
    search: '',
    minPrice: undefined,
    maxPrice: undefined,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  // Getters
  const filteredProducts = computed(() => {
    return products.value;
  });

  const categories = computed(() => {
    const cats = new Set(products.value.map((p) => p.category));
    return Array.from(cats);
  });

  const isFavorite = (productId: string) => {
    return favorites.value.some((p) => p.id === productId);
  };

  // Actions
  const fetchProducts = async () => {
    loading.value = true;
    error.value = '';

    try {
      products.value = await productService.getAllProducts(filters.value);
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки товаров';
    } finally {
      loading.value = false;
    }
  };

  const fetchProductById = async (id: string) => {
    loading.value = true;
    error.value = '';

    try {
      currentProduct.value = await productService.getProductById(id);
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки товара';
    } finally {
      loading.value = false;
    }
  };

  const fetchFavorites = async () => {
    try {
      favorites.value = await favoriteService.getFavorites();
    } catch (err: any) {
      console.error('Ошибка загрузки избранного:', err);
    }
  };

  const addToFavorites = async (productId: string) => {
    try {
      await favoriteService.addToFavorites(productId);
      await fetchFavorites();
    } catch (err: any) {
      error.value = err.message || 'Ошибка добавления в избранное';
    }
  };

  const removeFromFavorites = async (productId: string) => {
    try {
      await favoriteService.removeFromFavorites(productId);
      await fetchFavorites();
    } catch (err: any) {
      error.value = err.message || 'Ошибка удаления из избранного';
    }
  };

  const toggleFavorite = async (productId: string) => {
    if (isFavorite(productId)) {
      await removeFromFavorites(productId);
    } else {
      await addToFavorites(productId);
    }
  };

  const updateFilters = (newFilters: Partial<ProductFilters>) => {
    filters.value = { ...filters.value, ...newFilters };
    fetchProducts();
  };

  const clearFilters = () => {
    filters.value = {
      category: '',
      search: '',
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    };
    fetchProducts();
  };

  return {
    // State
    products,
    favorites,
    currentProduct,
    loading,
    error,
    filters,
    // Getters
    filteredProducts,
    categories,
    isFavorite,
    // Actions
    fetchProducts,
    fetchProductById,
    fetchFavorites,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    updateFilters,
    clearFilters,
  };
});
