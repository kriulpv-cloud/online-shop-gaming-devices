<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <!-- Логотип -->
        <router-link to="/" class="logo">
          <h1>Gaming Devices</h1>
        </router-link>

        <!-- Навигация -->
        <nav class="nav">
          <router-link to="/" class="nav-link">Главная</router-link>
          <router-link to="/products" class="nav-link">Каталог</router-link>
        </nav>

        <!-- Действия -->
        <div class="header-actions">
          <!-- Избранное -->
          <router-link v-if="isAuthenticated" to="/profile?tab=favorites" class="icon-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span v-if="favoritesCount > 0" class="badge">{{ favoritesCount }}</span>
          </router-link>

          <!-- Корзина -->
          <router-link to="/cart" class="icon-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span v-if="cartCount > 0" class="badge">{{ cartCount }}</span>
          </router-link>

          <!-- Профиль / Вход -->
          <router-link v-if="isAuthenticated" to="/profile" class="btn btn-primary btn-sm">
            Профиль
          </router-link>
          <router-link v-else to="/login" class="btn btn-primary btn-sm">
            Войти
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
/**
 * Компонент Header
 * Шапка сайта с навигацией и действиями
 * Автор: А.С. Испирян
 */

import { computed } from 'vue';
import { useAuthStore } from '../store/auth';
import { useCartStore } from '../store/cart';
import { useProductsStore } from '../store/products';

const authStore = useAuthStore();
const cartStore = useCartStore();
const productsStore = useProductsStore();

const isAuthenticated = computed(() => authStore.isAuthenticated);
const cartCount = computed(() => cartStore.cartCount);
const favoritesCount = computed(() => productsStore.favorites.length);
</script>

<style scoped>
.header {
  background-color: white;
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--header-height);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-height);
}

.logo h1 {
  font-size: 1.5rem;
  color: var(--primary-color);
  margin: 0;
}

.nav {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: var(--text-primary);
  font-weight: 500;
  transition: var(--transition-fast);
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--primary-color);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.icon-btn {
  position: relative;
  padding: 0.5rem;
  color: var(--text-primary);
  transition: var(--transition-fast);
}

.icon-btn:hover {
  color: var(--primary-color);
}

.icon-btn .badge {
  position: absolute;
  top: 0;
  right: 0;
  background-color: var(--danger-color);
  color: white;
  font-size: 0.75rem;
  padding: 0.125rem 0.375rem;
  border-radius: 9999px;
  min-width: 18px;
  text-align: center;
}

@media (max-width: 768px) {
  .nav {
    gap: 1rem;
  }
  
  .logo h1 {
    font-size: 1.25rem;
  }
}
</style>
