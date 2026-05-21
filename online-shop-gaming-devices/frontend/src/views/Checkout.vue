<template>
  <div class="checkout-page">
    <Header />
    
    <div class="container">
      <h1>Оформление заказа</h1>

      <div class="checkout-content">
        <form @submit.prevent="handleSubmit" class="checkout-form">
          <div class="form-section">
            <h2>Контактная информация</h2>
            
            <div class="form-group">
              <label class="form-label">Имя *</label>
              <input 
                v-model="formData.name" 
                type="text" 
                class="form-input" 
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label">Email *</label>
              <input 
                v-model="formData.email" 
                type="email" 
                class="form-input" 
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label">Телефон *</label>
              <input 
                v-model="formData.phone" 
                type="tel" 
                class="form-input" 
                required
              />
            </div>
          </div>

          <div class="form-section">
            <h2>Адрес доставки</h2>
            
            <div class="form-group">
              <label class="form-label">Адрес *</label>
              <textarea 
                v-model="formData.address" 
                class="form-textarea" 
                rows="3"
                required
              ></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Комментарий к заказу</label>
              <textarea 
                v-model="formData.comment" 
                class="form-textarea" 
                rows="3"
                placeholder="Дополнительная информация..."
              ></textarea>
            </div>
          </div>

          <div v-if="error" class="alert alert-error">
            {{ error }}
          </div>

          <button 
            type="submit" 
            class="btn btn-primary btn-lg" 
            :disabled="loading"
            style="width: 100%;"
          >
            <span v-if="loading" class="loading"></span>
            <span v-else>Оформить заказ</span>
          </button>
        </form>

        <div class="order-summary">
          <h2>Ваш заказ</h2>
          
          <div class="order-items">
            <div v-for="item in cartItems" :key="item.product.id" class="order-item">
              <img :src="item.product.images[0]" :alt="item.product.name" />
              <div class="order-item-info">
                <h4>{{ item.product.name }}</h4>
                <p>{{ item.quantity }} × {{ formatPrice(item.product.price) }} ₽</p>
              </div>
              <div class="order-item-total">
                {{ formatPrice(item.product.price * item.quantity) }} ₽
              </div>
            </div>
          </div>

          <div class="order-total">
            <div class="total-row">
              <span>Товаров:</span>
              <span>{{ cartCount }} шт.</span>
            </div>
            <div class="total-row">
              <span>Доставка:</span>
              <span>Бесплатно</span>
            </div>
            <div class="total-row total-final">
              <span>Итого:</span>
              <span>{{ formatPrice(cartTotal) }} ₽</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '../store/cart';
import { useOrdersStore } from '../store/orders';
import { useAuthStore } from '../store/auth';
import { userService } from '../services/user.service';
import Header from '../components/Header.vue';

const router = useRouter();
const cartStore = useCartStore();
const ordersStore = useOrdersStore();
const authStore = useAuthStore();

const formData = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
  comment: '',
});

const loading = ref(false);
const error = ref('');

const cartItems = computed(() => cartStore.items);
const cartCount = computed(() => cartStore.cartCount);
const cartTotal = computed(() => cartStore.cartTotal);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const handleSubmit = async () => {
  if (cartItems.value.length === 0) {
    error.value = 'Корзина пуста';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    const orderData = {
      userId: parseInt(authStore.userId),
      items: cartItems.value.map(item => ({
        productId: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
      })),
      total: cartTotal.value,
      address: formData.value.address,
      name: formData.value.name,
      email: formData.value.email,
      phone: formData.value.phone,
      comment: formData.value.comment,
    };

    const result = await ordersStore.createOrder(orderData);

    if (result.success) {
      cartStore.clearCart();
      router.push('/profile?tab=orders');
    } else {
      error.value = result.error || 'Ошибка при создании заказа';
    }
  } catch (err: any) {
    error.value = err.message || 'Ошибка при создании заказа';
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  // Загрузка данных пользователя
  try {
    const userInfo = await userService.getUserInfo(authStore.userId);
    formData.value.name = userInfo.name || '';
    formData.value.email = userInfo.email || '';
    formData.value.phone = userInfo.phone || '';
    formData.value.address = userInfo.address || '';
  } catch (err) {
    console.error('Ошибка загрузки данных пользователя:', err);
  }
});
</script>

<style scoped>
.checkout-page {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.container {
  padding: 2rem 0;
}

.container h1 {
  margin-bottom: 2rem;
}

.checkout-content {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2rem;
}

.checkout-form {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}

.form-section {
  margin-bottom: 2rem;
}

.form-section h2 {
  font-size: 1.25rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--border-color);
}

.order-summary {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  height: fit-content;
  position: sticky;
  top: calc(var(--header-height) + 20px);
}

.order-summary h2 {
  margin-bottom: 1.5rem;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  max-height: 400px;
  overflow-y: auto;
}

.order-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 1rem;
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.order-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.order-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--border-radius-sm);
}

.order-item-info h4 {
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.order-item-info p {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.order-item-total {
  font-weight: 600;
  text-align: right;
}

.order-total {
  border-top: 2px solid var(--border-color);
  padding-top: 1rem;
}

.total-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
}

.total-final {
  font-size: 1.25rem;
  font-weight: 700;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
  margin-top: 0.5rem;
}

@media (max-width: 1024px) {
  .checkout-content {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
}
</style>
