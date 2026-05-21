<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="product.images[0] || '/placeholder.jpg'" :alt="product.name" />
      <button 
        v-if="isAuthenticated" 
        class="favorite-btn" 
        :class="{ active: isFavorite }"
        @click="toggleFavorite"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" :fill="isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </button>
    </div>

    <div class="product-info">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-category">{{ product.category }}</p>
      <div class="product-rating">
        <span class="stars">★★★★★</span>
        <span class="rating-value">({{ product.rating }})</span>
      </div>
      <div class="product-footer">
        <span class="product-price">{{ formatPrice(product.price) }} ₽</span>
        <button class="btn btn-primary btn-sm" @click="addToCart">
          В корзину
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Компонент ProductCard
 * Карточка товара для отображения в каталоге
 * Автор: А.С. Испирян
 */

import { computed } from 'vue';
import { useAuthStore } from '../store/auth';
import { useCartStore } from '../store/cart';
import { useProductsStore } from '../store/products';
import type { Product } from '../types';

const props = defineProps<{
  product: Product;
}>();

const authStore = useAuthStore();
const cartStore = useCartStore();
const productsStore = useProductsStore();

const isAuthenticated = computed(() => authStore.isAuthenticated);
const isFavorite = computed(() => productsStore.isFavorite(props.product.id));

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const toggleFavorite = () => {
  productsStore.toggleFavorite(props.product.id);
};

const addToCart = () => {
  cartStore.addToCart(props.product);
};
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
  cursor: pointer;
}

.product-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.product-image {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--gray-400);
  transition: var(--transition-fast);
}

.favorite-btn:hover,
.favorite-btn.active {
  color: var(--danger-color);
}

.product-info {
  padding: 1rem;
}

.product-name {
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.product-category {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.stars {
  color: var(--warning-color);
}

.rating-value {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary-color);
}
</style>
