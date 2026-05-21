<template>
  <div class="admin-users">
    <div class="admin-header">
      <h1>Управление пользователями</h1>
      <router-link to="/admin" class="btn btn-secondary">Назад</router-link>
    </div>

    <div class="admin-content">
      <h2>Список пользователей</h2>

      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
      </div>

      <div v-else class="users-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Имя</th>
              <th>Email</th>
              <th>Роль</th>
              <th>Телефон</th>
              <th>Дата регистрации</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id">
              <td>{{ user.id }}</td>
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>
                <span class="badge badge-primary">{{ getRoleText(user.role) }}</span>
              </td>
              <td>{{ user.phone || '-' }}</td>
              <td>{{ formatDate(user.createdAt) }}</td>
              <td>
                <span class="badge" :class="user.isActive ? 'badge-success' : 'badge-danger'">
                  {{ user.isActive ? 'Активен' : 'Неактивен' }}
                </span>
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
import axios from 'axios';
import { useAuthStore } from '../../store/auth';
import type { User } from '../../types';

const authStore = useAuthStore();

const users = ref<User[]>([]);
const loading = ref(false);

const getRoleText = (role: string) => {
  const roles: Record<string, string> = {
    CLIENT: 'Клиент',
    ADMIN: 'Администратор',
    MANAGER: 'Менеджер',
    SALES_MANAGER: 'Менеджер по продажам',
    CONTENT_MANAGER: 'Контент-менеджер',
  };
  return roles[role] || role;
};

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('ru-RU');
};

onMounted(async () => {
  loading.value = true;
  try {
    const response = await axios.get(`${import.meta.env.VITE_BASE_HOST}/api/admin/users`, {
      headers: {
        Authorization: `Bearer ${authStore.accessToken}`,
      },
    });
    users.value = response.data;
  } catch (err) {
    console.error('Ошибка загрузки пользователей:', err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.admin-users {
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

.users-table {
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

.loading-container {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

.badge-primary { background-color: var(--primary-color); color: white; }
.badge-success { background-color: var(--success-color); color: white; }
.badge-danger { background-color: var(--danger-color); color: white; }
</style>
