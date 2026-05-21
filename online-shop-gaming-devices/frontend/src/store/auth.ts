/**
 * Store аутентификации
 * Управление состоянием авторизации пользователя
 * Автор: А.С. Испирян
 */

import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authService } from '../services/auth.service';
import { useRouter } from 'vue-router';

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter();

  // State
  const email = ref('');
  const password = ref('');
  const userName = ref(localStorage.getItem('userName') || '');
  const accessToken = ref(localStorage.getItem('accessToken') || '');
  const userRole = ref(localStorage.getItem('userRole') || '');
  const userId = ref(localStorage.getItem('userId') || '');
  const loading = ref(false);
  const error = ref('');

  // Getters
  const isAuthenticated = computed(() => !!accessToken.value);
  const isAdmin = computed(() => {
    return ['ADMIN', 'MANAGER', 'CONTENT_MANAGER', 'SALES_MANAGER'].includes(userRole.value);
  });
  const user = computed(() => ({
    id: userId.value,
    email: email.value,
    name: userName.value,
    role: userRole.value,
  }));

  // Actions
  const login = async () => {
    loading.value = true;
    error.value = '';

    try {
      const payload = {
        email: email.value,
        password: password.value,
      };

      const response = await authService.login(payload);

      accessToken.value = response.access_token;
      userRole.value = response.role;
      userId.value = response.userId.toString();

      // Получаем профиль пользователя для имени
      try {
        const profile = await authService.getProfile(response.access_token);
        userName.value = profile.name || 'Пользователь';
        localStorage.setItem('userName', profile.name || 'Пользователь');
      } catch (e) {
        userName.value = 'Пользователь';
      }

      // Сохранение в localStorage
      localStorage.setItem('accessToken', response.access_token);
      localStorage.setItem('userRole', response.role);
      localStorage.setItem('userId', response.userId.toString());

      // Настройка interceptors
      authService.constructor.setupInterceptors(response.access_token);

      // Перенаправление
      if (isAdmin.value) {
        router.push('/admin');
      } else {
        router.push('/');
      }

      return { success: true };
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Ошибка входа';
      return { success: false };
    } finally {
      loading.value = false;
    }
  };

  const register = async () => {
    loading.value = true;
    error.value = '';

    try {
      const payload = {
        email: email.value,
        password: password.value,
        name: userName.value,
      };

      const response = await authService.register(payload);

      accessToken.value = response.access_token;
      userRole.value = response.role;
      userId.value = response.userId.toString();

      // Сохранение в localStorage
      localStorage.setItem('accessToken', response.access_token);
      localStorage.setItem('userRole', response.role);
      localStorage.setItem('userId', response.userId.toString());

      // Настройка interceptors
      authService.constructor.setupInterceptors(response.access_token);

      router.push('/');

      return { success: true };
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Ошибка регистрации';
      return { success: false };
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    accessToken.value = '';
    userRole.value = '';
    userId.value = '';
    email.value = '';
    password.value = '';
    userName.value = '';

    localStorage.removeItem('accessToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');

    router.push('/login');
  };

  const clearForm = () => {
    email.value = '';
    password.value = '';
    userName.value = '';
    error.value = '';
  };

  const checkAuth = async () => {
    if (accessToken.value) {
      try {
        await authService.getProfile(accessToken.value);
        return true;
      } catch (err) {
        logout();
        return false;
      }
    }
    return false;
  };

  return {
    // State
    email,
    password,
    userName,
    accessToken,
    userRole,
    userId,
    loading,
    error,
    // Getters
    isAuthenticated,
    isAdmin,
    user,
    // Actions
    login,
    register,
    logout,
    clearForm,
    checkAuth,
  };
});
