<template>
  <div class="register-page">
    <div class="register-container">
      <div class="register-card">
        <h1>Регистрация</h1>
        <p class="subtitle">Создайте новый аккаунт</p>

        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <label class="form-label">Имя</label>
            <input 
              v-model="authStore.userName" 
              type="text" 
              class="form-input" 
              placeholder="Ваше имя"
              required
            />
          </div>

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
            <span v-else>Зарегистрироваться</span>
          </button>
        </form>

        <div class="register-footer">
          <p>Уже есть аккаунт? <router-link to="/login">Войти</router-link></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '../store/auth';

const authStore = useAuthStore();

const handleRegister = async () => {
  await authStore.register();
};
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
}

.register-container {
  width: 100%;
  max-width: 450px;
  padding: 2rem;
}

.register-card {
  background: white;
  border-radius: var(--border-radius-lg);
  padding: 3rem;
  box-shadow: var(--shadow-xl);
}

.register-card h1 {
  text-align: center;
  margin-bottom: 0.5rem;
}

.subtitle {
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.register-footer {
  margin-top: 2rem;
  text-align: center;
}

.register-footer p {
  color: var(--text-secondary);
}

.register-footer a {
  color: var(--primary-color);
  font-weight: 600;
}
</style>
