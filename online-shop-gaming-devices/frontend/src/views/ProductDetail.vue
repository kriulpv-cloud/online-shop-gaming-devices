<template>
  <div class="product-detail-page">
    <Header />
    
    <div class="container">
      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
      </div>

      <div v-else-if="product" class="product-detail">
        <!-- Изображения -->
        <div class="product-images">
          <div class="main-image">
            <img :src="currentImage" :alt="product.name" />
          </div>
          <div class="image-thumbnails">
            <img 
              v-for="(image, index) in product.images" 
              :key="index"
              :src="image"
              :alt="`${product.name} ${index + 1}`"
              :class="{ active: currentImage === image }"
              @click="currentImage = image"
            />
          </div>
        </div>

        <!-- Информация -->
        <div class="product-info">
          <h1>{{ product.name }}</h1>
          <p class="category">{{ product.category }}</p>
          
          <div class="rating">
            <span class="stars">★★★★★</span>
            <span class="rating-value">({{ product.rating }} отзывов)</span>
          </div>

          <div class="price">{{ formatPrice(product.price) }} ₽</div>

          <div class="stock" :class="{ 'out-of-stock': product.stock === 0 }">
            {{ product.stock > 0 ? `В наличии: ${product.stock} шт.` : 'Нет в наличии' }}
          </div>

          <div class="actions">
            <button 
              class="btn btn-primary btn-lg" 
              @click="addToCart"
              :disabled="product.stock === 0"
            >
              Добавить в корзину
            </button>
            <button 
              v-if="isAuthenticated"
              class="btn btn-outline btn-lg favorite-btn" 
              @click="toggleFavorite"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" :fill="isFavorite ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {{ isFavorite ? 'В избранном' : 'В избранное' }}
            </button>
          </div>

          <div class="description">
            <h3>Описание</h3>
            <p>{{ product.description }}</p>
          </div>

          <div class="specifications">
            <h3>Характеристики</h3>
            <table>
              <tr v-for="(value, key) in product.specifications" :key="key">
                <td class="spec-key">{{ key }}</td>
                <td class="spec-value">{{ value }}</td>
              </tr>
            </table>
          </div>
        </div>
      </div>

      <div v-else class="error-state">
        <p>Товар не найден</p>
        <router-link to="/products" class="btn btn-primary">
          Вернуться в каталог
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useProductsStore } from '../store/products';
import { useCartStore } from '../store/cart';
import { useAuthStore } from '../store/auth';
import Header from '../components/Header.vue';

const route = useRoute();
const productsStore = useProductsStore();
const cartStore = useCartStore();
const authStore = useAuthStore();

const currentImage = ref('');

const loading = computed(() => productsStore.loading);
const product = computed(() => productsStore.currentProduct);
const isFavorite = computed(() => product.value ? productsStore.isFavorite(product.value.id) : false);
const isAuthenticated = computed(() => authStore.isAuthenticated);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const addToCart = () => {
  if (product.value) {
    cartStore.addToCart(product.value);
  }
};

const toggleFavorite = () => {
  if (product.value) {
    productsStore.toggleFavorite(product.value.id);
  }
};

onMounted(async () => {
  const productId = route.params.id as string;
  await productsStore.fetchProductById(productId);
  
  if (product.value && product.value.images.length > 0) {
    currentImage.value = product.value.images[0];
  }
});
</script>

<style scoped>
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  padding: 3rem 0;
}

.product-images {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.main-image {
  width: 100%;
  height: 500px;
  background: white;
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: var(--shadow);
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-thumbnails {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 0.5rem;
}

.image-thumbnails img {
  width: 100%;
  height: 100px;
  object-fit: cover;
  border-radius: var(--border-radius-sm);
  cursor: pointer;
  border: 2px solid transparent;
  transition: var(--transition-fast);
}

.image-thumbnails img:hover,
.image-thumbnails img.active {
  border-color: var(--primary-color);
}

.product-info h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.category {
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.stars {
  color: var(--warning-color);
  font-size: 1.25rem;
}

.rating-value {
  color: var(--text-secondary);
}

.price {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 1rem;
}

.stock {
  color: var(--success-color);
  font-weight: 600;
  margin-bottom: 2rem;
}

.stock.out-of-stock {
  color: var(--danger-color);
}

.actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.favorite-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.description,
.specifications {
  margin-top: 2rem;
}

.description h3,
.specifications h3 {
  margin-bottom: 1rem;
}

.specifications table {
  width: 100%;
  border-collapse: collapse;
}

.specifications tr {
  border-bottom: 1px solid var(--border-color);
}

.spec-key {
  padding: 0.75rem 0;
  font-weight: 600;
  width: 40%;
}

.spec-value {
  padding: 0.75rem 0;
  color: var(--text-secondary);
}

.loading-container,
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
  gap: 1rem;
}

@media (max-width: 1024px) {
  .product-detail {
    grid-template-columns: 1fr;
  }
}
</style>
