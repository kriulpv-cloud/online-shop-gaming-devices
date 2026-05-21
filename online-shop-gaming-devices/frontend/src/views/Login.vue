<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <h1>Вход в систему</h1>
        <p class="subtitle">Войдите в свой аккаунт</p>

        <form @submit.prevent="handleLogin">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input 
              v-model="authStore.email" 
              type="email" 
              class="form-input" 
              placeholder="example@mail.com"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label">Пароль</label>
            <input 
              v-model="authStore.password" 
              type="password" 
              class="form-input" 
              placeholder="••••••••"
              required
            />
          </div>

          <div v-if="authStore.error" class="alert alert-error">
            {{ authStore.error }}
          </div>

          <button 
            type="submit" 
            class="btn btn-primary btn-lg" 
            :disabled="authStore.loading"
            style="width: 100%;"
          >
            <span v-if="authStore.loading" class="loading"></span>
            <span v-else>Войти</span>
          </button>
        </form>

        <div class="login-footer">
          <p>Нет аккаунта? <router-link to="/register">Зарегистрироваться</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Страница Login
 * Вход в систему
 * Автор: А.С. Испирян
 */

import { useAuthStore } from '../store/auth';

const authStore = useAuthStore();

const handleLogin = async () => {
  await authStore.login();
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
}

.login-container {
  width: 100%;
  max-width: 450px;
  padding: 2rem;
}

.login-card {
  background: white;
  border-radius: var(--border-radius-lg);
  padding: 3rem;
  box-shadow: var(--shadow-xl);
}

.login-card h1 {
  text-align: center;
  margin-bottom: 0.5rem;
}

.subtitle {
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.login-footer {
  margin-top: 2rem;
  text-align: center;
}

.login-footer p {
  color: var(--text-secondary);
}

.login-footer a {
  color: var(--primary-color);
  font-weight: 600;
}
</style>
