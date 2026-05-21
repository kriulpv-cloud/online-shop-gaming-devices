/**
 * Сервис пользователей
 * Работа с API для управления профилем пользователя
 * Автор: А.С. Испирян
 */

import axios, { AxiosInstance } from 'axios';
import type { User, Order } from '../types';

export class UserService {
  private apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: import.meta.env.VITE_BASE_HOST || 'http://localhost:4000',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.apiClient.interceptors.request.use((config) => {
      const token = localStorage.getItem('accessToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  /**
   * Получение профиля пользователя
   */
  async getProfile(): Promise<User> {
    try {
      const response = await this.apiClient.get<User>('/api/user/profile');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения профиля:', error);
      throw error;
    }
  }

  /**
   * Обновление профиля пользователя
   */
  async updateProfile(data: Partial<User>): Promise<User> {
    try {
      const response = await this.apiClient.patch<User>('/api/user/profile', data);
      return response.data;
    } catch (error) {
      console.error('Ошибка обновления профиля:', error);
      throw error;
    }
  }

  /**
   * Изменение пароля
   */
  async changePassword(oldPassword: string, newPassword: string): Promise<User> {
    try {
      const response = await this.apiClient.patch<User>('/api/user/change-password', {
        oldPassword,
        newPassword,
      });
      return response.data;
    } catch (error) {
      console.error('Ошибка изменения пароля:', error);
      throw error;
    }
  }

  /**
   * Получение информации о пользователе
   */
  async getUserInfo(userId: string): Promise<Partial<User>> {
    try {
      const response = await this.apiClient.get<Partial<User>>(`/api/user/info/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка получения информации:', error);
      throw error;
    }
  }

  /**
   * Обновление информации о пользователе
   */
  async updateUserInfo(data: {
    id: string;
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
  }): Promise<Partial<User>> {
    try {
      const response = await this.apiClient.patch<Partial<User>>('/api/user/update-info', data);
      return response.data;
    } catch (error) {
      console.error('Ошибка обновления информации:', error);
      throw error;
    }
  }

  /**
   * Получение заказов пользователя
   */
  async getUserOrders(): Promise<Order[]> {
    try {
      const response = await this.apiClient.get<Order[]>('/api/user/orders');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения заказов:', error);
      throw error;
    }
  }
}

export const userService = new UserService();
