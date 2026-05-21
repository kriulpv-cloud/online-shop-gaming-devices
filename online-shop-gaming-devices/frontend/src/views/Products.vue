<template>
  <div class="products-page">
    <Header />
    
    <div class="container">
      <div class="products-layout">
        <!-- Фильтры -->
        <aside class="filters-sidebar">
          <h3>Фильтры</h3>
          
          <!-- Категории -->
          <div class="filter-group">
            <h4>Категория</h4>
            <select v-model="selectedCategory" class="form-select">
              <option value="">Все категории</option>
              <option v-for="cat in categories" :key="cat" :value="cat">
                {{ cat }}
              </option>
            </select>
          </div>

          <!-- Поиск -->
          <div class="filter-group">
            <h4>Поиск</h4>
            <input 
              v-model="searchQuery" 
              type="text" 
              class="form-input" 
              placeholder="Название товара..."
            />
          </div>

          <!-- Цена -->
          <div class="filter-group">
            <h4>Цена</h4>
            <div class="price-inputs">
              <input 
                v-model.number="minPrice" 
                type="number" 
                class="form-input" 
                placeholder="От"
              />
              <input 
                v-model.number="maxPrice" 
                type="number" 
                class="form-input" 
                placeholder="До"
              />
            </div>
          </div>

          <button @click="applyFilters" class="btn btn-primary" style="width: 100%;">
            Применить
          </button>
          
          <button @click="clearFilters" class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;">
            Сбросить
          </button>
        </aside>

        <!-- Список товаров -->
        <main class="products-main">
          <div class="products-header">
            <h2>Каталог товаров</h2>
            <select v-model="sortBy" @change="applyFilters" class="form-select">
              <option value="createdAt">По новизне</option>
              <option value="price">По цене</option>
              <option value="name">По названию</option>
            </select>
          </div>

          <div v-if="loading" class="loading-container">
            <div class="loading"></div>
          </div>

          <div v-else-if="products.length > 0" class="grid grid-cols-3">
            <ProductCard 
              v-for="product in products" 
              :key="product.id" 
              :product="product"
              @click="goToProduct(product.id)"
            />
          </div>

          <div v-else class="empty-state">
            <p>Товары не найдены</p>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useProductsStore } from '../store/products';
import Header from '../components/Header.vue';
import ProductCard from '../components/ProductCard.vue';

const router = useRouter();
const route = useRoute();
const productsStore = useProductsStore();

const selectedCategory = ref('');
const searchQuery = ref('');
const minPrice = ref<number>();
const maxPrice = ref<number>();
const sortBy = ref('createdAt');

const loading = computed(() => productsStore.loading);
const products = computed(() => productsStore.products);
const categories = computed(() => productsStore.categories);

const applyFilters = () => {
  productsStore.updateFilters({
    category: selectedCategory.value,
    search: searchQuery.value,
    minPrice: minPrice.value,
    maxPrice: maxPrice.value,
    sortBy: sortBy.value,
    sortOrder: 'desc',
  });
};

const clearFilters = () => {
  selectedCategory.value = '';
  searchQuery.value = '';
  minPrice.value = undefined;
  maxPrice.value = undefined;
  sortBy.value = 'createdAt';
  productsStore.clearFilters();
};

const goToProduct = (id: string) => {
  router.push(`/products/${id}`);
};

onMounted(() => {
  // Проверка query параметров
  if (route.query.category) {
    selectedCategory.value = route.query.category as string;
  }
  productsStore.fetchProducts();
});

watch(() => route.query.category, (newCategory) => {
  if (newCategory) {
    selectedCategory.value = newCategory as string;
    applyFilters();
  }
});
</script>

<style scoped>
.products-layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 2rem;
  padding: 2rem 0;
}

.filters-sidebar {
  background: white;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  height: fit-content;
  position: sticky;
  top: calc(var(--header-height) + 20px);
  box-shadow: var(--shadow);
}

.filters-sidebar h3 {
  margin-bottom: 1.5rem;
  font-size: 1.25rem;
}

.filter-group {
  margin-bottom: 1.5rem;
}

.filter-group h4 {
  margin-bottom: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
}

.price-inputs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.products-header h2 {
  margin: 0;
}

.products-header select {
  width: 200px;
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

.empty-state {
  text-align: center;
  padding: 4rem 0;
  color: var(--text-secondary);
  font-size: 1.125rem;
}

@media (max-width: 1024px) {
  .products-layout {
    grid-template-columns: 1fr;
  }
  
  .filters-sidebar {
    position: static;
  }
}
</style>
