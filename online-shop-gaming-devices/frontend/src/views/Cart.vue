<template>
  <div class="cart-page">
    <Header />
    
    <div class="container">
      <h1>Корзина</h1>

      <div v-if="cartItems.length === 0" class="empty-cart">
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="9" cy="21" r="1"></circle>
          <circle cx="20" cy="21" r="1"></circle>
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
        </svg>
        <h2>Корзина пуста</h2>
        <p>Добавьте товары из каталога</p>
        <router-link to="/products" class="btn btn-primary">
          Перейти в каталог
        </router-link>
      </div>

      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in cartItems" :key="item.product.id" class="cart-item">
            <div class="item-image">
              <img :src="item.product.images[0]" :alt="item.product.name" />
            </div>
            
            <div class="item-info">
              <h3>{{ item.product.name }}</h3>
              <p class="item-category">{{ item.product.category }}</p>
              <p class="item-price">{{ formatPrice(item.product.price) }} ₽</p>
            </div>

            <div class="item-quantity">
              <button @click="decrementQuantity(item.product.id)" class="quantity-btn">-</button>
              <span class="quantity">{{ item.quantity }}</span>
              <button @click="incrementQuantity(item.product.id)" class="quantity-btn">+</button>
            </div>

            <div class="item-total">
              {{ formatPrice(item.product.price * item.quantity) }} ₽
            </div>

            <button @click="removeItem(item.product.id)" class="remove-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        </div>

        <div class="cart-summary">
          <h2>Итого</h2>
          
          <div class="summary-row">
            <span>Товаров:</span>
            <span>{{ cartCount }} шт.</span>
          </div>

          <div class="summary-row">
            <span>Сумма:</span>
            <span>{{ formatPrice(cartTotal) }} ₽</span>
          </div>

          <div class="summary-total">
            <span>Итого:</span>
            <span>{{ formatPrice(cartTotal) }} ₽</span>
          </div>

          <router-link to="/checkout" class="btn btn-primary btn-lg" style="width: 100%;">
            Оформить заказ
          </router-link>

          <button @click="clearCart" class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;">
            Очистить корзину
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useCartStore } from '../store/cart';
import Header from '../components/Header.vue';

const cartStore = useCartStore();

const cartItems = computed(() => cartStore.items);
const cartCount = computed(() => cartStore.cartCount);
const cartTotal = computed(() => cartStore.cartTotal);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const incrementQuantity = (productId: string) => {
  cartStore.incrementQuantity(productId);
};

const decrementQuantity = (productId: string) => {
  cartStore.decrementQuantity(productId);
};

const removeItem = (productId: string) => {
  cartStore.removeFromCart(productId);
};

const clearCart = () => {
  if (confirm('Вы уверены, что хотите очистить корзину?')) {
    cartStore.clearCart();
  }
};
</script>

<style scoped>
.cart-page {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.container {
  padding: 2rem 0;
}

.container h1 {
  margin-bottom: 2rem;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
  text-align: center;
  gap: 1rem;
}

.empty-cart svg {
  color: var(--gray-300);
}

.empty-cart h2 {
  color: var(--text-primary);
}

.empty-cart p {
  color: var(--text-secondary);
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: 1.5rem;
  align-items: center;
  background: white;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}

.item-image {
  width: 100px;
  height: 100px;
  border-radius: var(--border-radius-sm);
  overflow: hidden;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info h3 {
  font-size: 1.125rem;
  margin-bottom: 0.25rem;
}

.item-category {
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.item-price {
  font-weight: 600;
  color: var(--primary-color);
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-btn {
  width: 32px;
  height: 32px;
  border: 1px solid var(--border-color);
  background: white;
  border-radius: var(--border-radius-sm);
  cursor: pointer;
  transition: var(--transition-fast);
  font-size: 1.125rem;
}

.quantity-btn:hover {
  background: var(--gray-100);
}

.quantity {
  min-width: 40px;
  text-align: center;
  font-weight: 600;
}

.item-total {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  min-width: 120px;
  text-align: right;
}

.remove-btn {
  background: none;
  border: none;
  color: var(--danger-color);
  cursor: pointer;
  padding: 0.5rem;
  transition: var(--transition-fast);
}

.remove-btn:hover {
  opacity: 0.7;
}

.cart-summary {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  height: fit-content;
  position: sticky;
  top: calc(var(--header-height) + 20px);
}

.cart-summary h2 {
  margin-bottom: 1.5rem;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--border-color);
}

.summary-total {
  display: flex;
  justify-content: space-between;
  padding: 1.5rem 0;
  font-size: 1.25rem;
  font-weight: 700;
  border-top: 2px solid var(--border-color);
  margin-top: 1rem;
  margin-bottom: 1.5rem;
}

@media (max-width: 1024px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  
  .cart-summary {
    position: static;
  }
  
  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 1rem;
  }
  
  .item-quantity,
  .item-total {
    grid-column: 2;
  }
  
  .remove-btn {
    grid-column: 2;
    justify-self: end;
  }
}
</style>
