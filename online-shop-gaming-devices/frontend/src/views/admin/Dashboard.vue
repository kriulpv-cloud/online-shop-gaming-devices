<template>
  <div class="admin-dashboard">
    <div class="admin-header">
      <h1>Панель администратора</h1>
      <button @click="logout" class="btn btn-secondary">Выйти</button>
    </div>

    <div class="admin-nav">
      <router-link to="/admin" class="nav-item" exact-active-class="active">
        Главная
      </router-link>
      <router-link to="/admin/products" class="nav-item" active-class="active">
        Товары
      </router-link>
      <router-link to="/admin/orders" class="nav-item" active-class="active">
        Заказы
      </router-link>
      <router-link to="/admin/users" class="nav-item" active-class="active">
        Пользователи
      </router-link>
      <router-link to="/" class="nav-item">
        На сайт
      </router-link>
    </div>

    <div class="dashboard-content">
      <h2>Добро пожаловать в панель администратора!</h2>
      
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Товары</h3>
          <p class="stat-value">{{ stats.products }}</p>
        </div>
        
        <div class="stat-card">
          <h3>Заказы</h3>
          <p class="stat-value">{{ stats.orders }}</p>
        </div>
        
        <div class="stat-card">
          <h3>Пользователи</h3>
          <p class="stat-value">{{ stats.users }}</p>
        </div>
        
        <div class="stat-card">
          <h3>Выручка</h3>
          <p class="stat-value">{{ formatPrice(stats.revenue) }} ₽</p>
        </div>
      </div>

      <div class="quick-actions">
        <h3>Быстрые действия</h3>
        <div class="actions-grid">
          <router-link to="/admin/products" class="action-card">
            <h4>Управление товарами</h4>
            <p>Добавить, редактировать или удалить товары</p>
          </router-link>
          
          <router-link to="/admin/orders" class="action-card">
            <h4>Управление заказами</h4>
            <p>Просмотр и обработка заказов</p>
          </router-link>
          
          <router-link to="/admin/users" class="action-card">
            <h4>Управление пользователями</h4>
            <p>Просмотр списка пользователей</p>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../store/auth';
import axios from 'axios';

const router = useRouter();
const authStore = useAuthStore();

const stats = ref({
  products: 0,
  orders: 0,
  users: 0,
  revenue: 0,
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const logout = () => {
  authStore.logout();
};

onMounted(async () => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_BASE_HOST}/api/admin/statistics`, {
      headers: {
        Authorization: `Bearer ${authStore.accessToken}`,
      },
    });
    stats.value = {
      products: response.data.totalProducts || 0,
      orders: response.data.totalOrders || 0,
      users: response.data.totalUsers || 0,
      revenue: response.data.totalRevenue || 0,
    };
  } catch (err) {
    console.error('Ошибка загрузки статистики:', err);
  }
});
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.admin-header {
  background: white;
  padding: 1.5rem 2rem;
  box-shadow: var(--shadow);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-header h1 {
  margin: 0;
}

.admin-nav {
  background: white;
  padding: 0 2rem;
  display: flex;
  gap: 2rem;
  border-bottom: 1px solid var(--border-color);
}

.nav-item {
  padding: 1rem 0;
  color: var(--text-primary);
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: var(--transition-fast);
}

.nav-item:hover,
.nav-item.active {
  color: var(--primary-color);
  border-bottom-color: var(--primary-color);
}

.dashboard-content {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.dashboard-content h2 {
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
}

.stat-card h3 {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--primary-color);
}

.quick-actions h3 {
  margin-bottom: 1.5rem;
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.action-card {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  text-decoration: none;
  transition: var(--transition);
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.action-card h4 {
  color: var(--primary-color);
  margin-bottom: 0.5rem;
}

.action-card p {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .actions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
