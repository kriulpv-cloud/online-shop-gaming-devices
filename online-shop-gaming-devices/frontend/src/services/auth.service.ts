/**
 * Сервис аутентификации
 * Работа с API для входа, регистрации и профиля
 * Автор: А.С. Испирян
 */

import axios, { AxiosInstance } from 'axios';

export class AuthService {
  private apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: import.meta.env.VITE_BASE_HOST || 'http://localhost:4000',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Настройка interceptors для добавления токена
   */
  static setupInterceptors(token: string) {
    axios.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  /**
   * Вход в систему
   */
  async login(credentials: { email: string; password: string }) {
    const response = await this.apiClient.post('/api/auth/login', credentials);
    return response.data;
  }

  /**
   * Регистрация нового пользователя
   */
  async register(data: { email: string; password: string; name: string; role?: string }) {
    const response = await this.apiClient.post('/api/auth/register', data);
    return response.data;
  }

  /**
   * Получение профиля текущего пользователя
   */
  async getProfile(token: string) {
    const response = await this.apiClient.get('/api/auth/profile', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  }
}

export const authService = new AuthService();
