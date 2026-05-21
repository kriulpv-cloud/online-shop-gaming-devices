<template>
  <div class="home">
    <Header />
    
    <!-- Hero секция -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1>Игровые девайсы для профессионалов</h1>
          <p>Лучшее оборудование для киберспорта и гейминга</p>
          <router-link to="/products" class="btn btn-primary btn-lg">
            Перейти в каталог
          </router-link>
        </div>
      </div>
    </section>

    <!-- Популярные товары -->
    <section class="popular-products">
      <div class="container">
        <h2>Популярные товары</h2>
        <div v-if="loading" class="loading-container">
          <div class="loading"></div>
        </div>
        <div v-else class="grid grid-cols-4">
          <ProductCard 
            v-for="product in popularProducts" 
            :key="product.id" 
            :product="product"
            @click="goToProduct(product.id)"
          />
        </div>
      </div>
    </section>

    <!-- Категории -->
    <section class="categories">
      <div class="container">
        <h2>Категории товаров</h2>
        <div class="grid grid-cols-4">
          <div 
            v-for="category in categories" 
            :key="category.name" 
            class="category-card"
            @click="goToCategory(category.name)"
          >
            <div class="category-icon">{{ category.icon }}</div>
            <h3>{{ category.name }}</h3>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
/**
 * Страница Home
 * Главная страница сайта
 * Автор: А.С. Испирян
 */

import { onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useProductsStore } from '../store/products';
import Header from '../components/Header.vue';
import ProductCard from '../components/ProductCard.vue';

const router = useRouter();
const productsStore = useProductsStore();

const loading = computed(() => productsStore.loading);
const popularProducts = computed(() => productsStore.products.slice(0, 8));

const categories = [
  { name: 'Мыши', icon: '🖱️' },
  { name: 'Клавиатуры', icon: '⌨️' },
  { name: 'Наушники', icon: '🎧' },
  { name: 'Коврики', icon: '📐' },
];

const goToProduct = (id: string) => {
  router.push(`/products/${id}`);
};

const goToCategory = (category: string) => {
  router.push({ path: '/products', query: { category } });
};

onMounted(() => {
  productsStore.fetchProducts();
});
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
}

.hero-content h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: white;
}

.hero-content p {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.popular-products,
.categories {
  padding: 4rem 0;
}

.popular-products h2,
.categories h2 {
  text-align: center;
  margin-bottom: 3rem;
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

.category-card {
  background: white;
  border-radius: var(--border-radius);
  padding: 2rem;
  text-align: center;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: var(--shadow);
}

.category-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.category-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.category-card h3 {
  font-size: 1.25rem;
  margin: 0;
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2rem;
  }
}
</style>
