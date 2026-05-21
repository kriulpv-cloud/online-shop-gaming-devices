<template>
  <div class="admin-orders">
    <div class="admin-header">
      <h1>Управление заказами</h1>
      <router-link to="/admin" class="btn btn-secondary">Назад</router-link>
    </div>

    <div class="admin-content">
      <h2>Список заказов</h2>

      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
      </div>

      <div v-else class="orders-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Клиент</th>
              <th>Дата</th>
              <th>Сумма</th>
              <th>Статус</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in orders" :key="order.id">
              <td>#{{ order.id }}</td>
              <td>{{ order.name }}</td>
              <td>{{ formatDate(order.createdAt) }}</td>
              <td>{{ formatPrice(order.total) }} ₽</td>
              <td>
                <span class="badge" :class="`badge-${getStatusClass(order.status)}`">
                  {{ getStatusText(order.status) }}
                </span>
              </td>
              <td>
                <select 
                  :value="order.status" 
                  @change="updateStatus(order.id, ($event.target as HTMLSelectElement).value)"
                  class="status-select"
                >
                  <option value="PENDING">Ожидает</option>
                  <option value="PROCESSING">В обработке</option>
                  <option value="SHIPPED">Отправлен</option>
                  <option value="DELIVERED">Доставлен</option>
                  <option value="CANCELLED">Отменен</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { orderService } from '../../services/order.service';
import type { Order } from '../../types';

const orders = ref<Order[]>([]);
const loading = ref(false);

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('ru-RU');
};

const getStatusText = (status: string) => {
  const statuses: Record<string, string> = {
    PENDING: 'Ожидает',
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

const updateStatus = async (orderId: number, newStatus: string) => {
  try {
    await orderService.updateOrderStatus(orderId, newStatus);
    const order = orders.value.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus as any;
    }
  } catch (err) {
    console.error('Ошибка обновления статуса:', err);
    alert('Ошибка при обновлении статуса заказа');
  }
};

onMounted(async () => {
  loading.value = true;
  try {
    orders.value = await orderService.getAllOrders();
  } catch (err) {
    console.error('Ошибка загрузки заказов:', err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.admin-orders {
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

.admin-content {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.admin-content h2 {
  margin-bottom: 2rem;
}

.orders-table {
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: var(--gray-100);
}

th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
}

td {
  padding: 1rem;
  border-top: 1px solid var(--border-color);
}

.status-select {
  padding: 0.5rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-sm);
  font-size: 0.875rem;
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

.badge-primary { background-color: var(--primary-color); color: white; }
.badge-success { background-color: var(--success-color); color: white; }
.badge-danger { background-color: var(--danger-color); color: white; }
.badge-warning { background-color: var(--warning-color); color: white; }
.badge-info { background-color: var(--info-color); color: white; }
</style>
