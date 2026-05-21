/**
 * Сервис аутентификации
 * Автор: А.С. Испирян
 */

import axios, { type AxiosInstance } from 'axios';

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  role?: string;
}

interface AuthResponse {
  access_token: string;
  role: string;
  userId: number;
}

export class AuthService {
  private static apiClient: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_HOST || 'http://localhost:4000',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  /**
   * Настройка перехватчиков для добавления токена в заголовки
   */
  static setupInterceptors(token: string) {
    this.apiClient.interceptors.request.use((config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  /**
   * Вход в систему
   */
  static async login(payload: LoginPayload): Promise<AuthResponse> {
    const response = await this.apiClient.post<AuthResponse>('/api/auth/login', payload);
    return response.data;
  }

  /**
   * Регистрация
   */
  static async register(payload: RegisterPayload): Promise<AuthResponse> {
    const response = await this.apiClient.post<AuthResponse>('/api/auth/register', payload);
    return response.data;
  }

  /**
   * Получение профиля
   */
  static async getProfile() {
    const response = await this.apiClient.get('/api/auth/profile');
    return response.data;
  }
}
