<template>
  <div class="profile-page">
    <Header />
    
    <div class="container">
      <h1>Личный кабинет</h1>

      <div class="profile-content">
        <aside class="profile-sidebar">
          <button 
            :class="{ active: activeTab === 'info' }" 
            @click="activeTab = 'info'"
          >
            Личная информация
          </button>
          <button 
            :class="{ active: activeTab === 'orders' }" 
            @click="activeTab = 'orders'"
          >
            Мои заказы
          </button>
          <button 
            :class="{ active: activeTab === 'favorites' }" 
            @click="activeTab = 'favorites'"
          >
            Избранное
          </button>
          <button @click="handleLogout" class="logout-btn">
            Выйти
          </button>
        </aside>

        <main class="profile-main">
          <!-- Личная информация -->
          <div v-if="activeTab === 'info'" class="tab-content">
            <h2>Личная информация</h2>
            
            <form @submit.prevent="updateInfo" class="profile-form">
              <div class="form-group">
                <label class="form-label">Имя</label>
                <input 
                  v-model="userInfo.name" 
                  type="text" 
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label class="form-label">Email</label>
                <input 
                  v-model="userInfo.email" 
                  type="email" 
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label class="form-label">Телефон</label>
                <input 
                  v-model="userInfo.phone" 
                  type="tel" 
                  class="form-input"
                />
              </div>

              <div class="form-group">
                <label class="form-label">Адрес</label>
                <textarea 
                  v-model="userInfo.address" 
                  class="form-textarea"
                  rows="3"
                ></textarea>
              </div>

              <button type="submit" class="btn btn-primary" :disabled="updating">
                <span v-if="updating" class="loading"></span>
                <span v-else>Сохранить изменения</span>
              </button>
            </form>
          </div>

          <!-- Мои заказы -->
          <div v-if="activeTab === 'orders'" class="tab-content">
            <h2>Мои заказы</h2>
            
            <div v-if="loadingOrders" class="loading-container">
              <div class="loading"></div>
            </div>

            <div v-else-if="orders.length === 0" class="empty-state">
              <p>У вас пока нет заказов</p>
              <router-link to="/products" class="btn btn-primary">
                Перейти в каталог
              </router-link>
            </div>

            <div v-else class="orders-list">
              <div v-for="order in orders" :key="order.id" class="order-card">
                <div class="order-header">
                  <div>
                    <h3>Заказ #{{ order.id }}</h3>
                    <p class="order-date">{{ formatDate(order.createdAt) }}</p>
                  </div>
                  <span class="badge" :class="`badge-${getStatusClass(order.status)}`">
                    {{ getStatusText(order.status) }}
                  </span>
                </div>

                <div class="order-items">
                  <div v-for="item in order.items" :key="item.id" class="order-item">
                    <img :src="item.product.images[0]" :alt="item.product.name" />
                    <div>
                      <h4>{{ item.product.name }}</h4>
                      <p>{{ item.quantity }} × {{ formatPrice(item.price) }} ₽</p>
                    </div>
                  </div>
                </div>

                <div class="order-footer">
                  <span class="order-total">Итого: {{ formatPrice(order.total) }} ₽</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Избранное -->
          <div v-if="activeTab === 'favorites'" class="tab-content">
            <h2>Избранное</h2>
            
            <div v-if="loadingFavorites" class="loading-container">
              <div class="loading"></div>
            </div>

            <div v-else-if="favorites.length === 0" class="empty-state">
              <p>У вас пока нет избранных товаров</p>
              <router-link to="/products" class="btn btn-primary">
                Перейти в каталог
              </router-link>
            </div>

            <div v-else class="grid grid-cols-3">
              <ProductCard 
                v-for="product in favorites" 
                :key="product.id" 
                :product="product"
                @click="goToProduct(product.id)"
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../store/auth';
import { useOrdersStore } from '../store/orders';
import { useProductsStore } from '../store/products';
import { userService } from '../services/user.service';
import Header from '../components/Header.vue';
import ProductCard from '../components/ProductCard.vue';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const ordersStore = useOrdersStore();
const productsStore = useProductsStore();

const activeTab = ref('info');
const updating = ref(false);

const userInfo = ref({
  name: '',
  email: '',
  phone: '',
  address: '',
});

const orders = computed(() => ordersStore.orders);
const favorites = computed(() => productsStore.favorites);
const loadingOrders = computed(() => ordersStore.loading);
const loadingFavorites = computed(() => productsStore.loading);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const getStatusText = (status: string) => {
  const statuses: Record<string, string> = {
    PENDING: 'Ожидает обработки',
    PROCESSING: 'В обработке',
    SHIPPED: 'Отправлен',
    DELIVERED: 'Доставлен',
    CANCELLED: 'Отменен',
  };
  return statuses[status] || status;
};

const getStatusClass = (status: string) => {
  const classes: Record<string, string> = {
    PENDING: 'warning',
    PROCESSING: 'info',
    SHIPPED: 'primary',
    DELIVERED: 'success',
    CANCELLED: 'danger',
  };
  return classes[status] || 'secondary';
};

const updateInfo = async () => {
  updating.value = true;
  try {
    await userService.updateUserInfo({
      id: authStore.userId,
      ...userInfo.value,
    });
    alert('Информация обновлена');
  } catch (err) {
    console.error('Ошибка обновления:', err);
    alert('Ошибка при обновлении информации');
  } finally {
    updating.value = false;
  }
};

const handleLogout = () => {
  if (confirm('Вы уверены, что хотите выйти?')) {
    authStore.logout();
  }
};

const goToProduct = (id: string) => {
  router.push(`/products/${id}`);
};

onMounted(async () => {
  // Проверка query параметра для вкладки
  if (route.query.tab) {
    activeTab.value = route.query.tab as string;
  }

  // Загрузка данных пользователя
  try {
    const info = await userService.getUserInfo(authStore.userId);
    userInfo.value = {
      name: info.name || '',
      email: info.email || '',
      phone: info.phone || '',
      address: info.address || '',
    };
  } catch (err) {
    console.error('Ошибка загрузки данных:', err);
  }

  // Загрузка заказов
  ordersStore.fetchOrders();

  // Загрузка избранного
  productsStore.fetchFavorites();
});

watch(() => route.query.tab, (newTab) => {
  if (newTab) {
    activeTab.value = newTab as string;
  }
});
</script>

<style scoped>
.profile-page {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.container {
  padding: 2rem 0;
}

.container h1 {
  margin-bottom: 2rem;
}

.profile-content {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 2rem;
}

.profile-sidebar {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  background: white;
  padding: 1.5rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  height: fit-content;
  position: sticky;
  top: calc(var(--header-height) + 20px);
}

.profile-sidebar button {
  padding: 0.75rem 1rem;
  border: none;
  background: transparent;
  text-align: left;
  border-radius: var(--border-radius-sm);
  cursor: pointer;
  transition: var(--transition-fast);
  font-weight: 500;
}

.profile-sidebar button:hover {
  background: var(--gray-100);
}

.profile-sidebar button.active {
  background: var(--primary-color);
  color: white;
}

.logout-btn {
  margin-top: 1rem;
  color: var(--danger-color) !important;
  border-top: 1px solid var(--border-color);
  padding-top: 1.5rem !important;
}

.profile-main {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}

.tab-content h2 {
  margin-bottom: 2rem;
}

.profile-form {
  max-width: 600px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-card {
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  padding: 1.5rem;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.order-header h3 {
  margin-bottom: 0.25rem;
}

.order-date {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
}

.order-item {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 1rem;
  align-items: center;
}

.order-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--border-radius-sm);
}

.order-item h4 {
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.order-item p {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.order-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.order-total {
  font-size: 1.125rem;
  font-weight: 700;
}

.loading-container,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 0;
  gap: 1rem;
}

.badge-primary { background-color: var(--primary-color); }
.badge-success { background-color: var(--success-color); }
.badge-danger { background-color: var(--danger-color); }
.badge-warning { background-color: var(--warning-color); }
.badge-info { background-color: var(--info-color); }

@media (max-width: 1024px) {
  .profile-content {
    grid-template-columns: 1fr;
  }
  
  .profile-sidebar {
    position: static;
    flex-direction: row;
    overflow-x: auto;
  }
}
</style>
