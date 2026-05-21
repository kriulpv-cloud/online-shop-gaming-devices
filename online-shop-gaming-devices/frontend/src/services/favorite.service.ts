/**
 * Сервис избранного
 * Работа с API для управления избранными товарами
 * Автор: А.С. Испирян
 */

import axios, { AxiosInstance } from 'axios';
import type { Product } from '../types';

export class FavoriteService {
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
   * Получение избранных товаров
   */
  async getFavorites(): Promise<Product[]> {
    try {
      const response = await this.apiClient.get<Product[]>('/api/products/favorites');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения избранного:', error);
      throw error;
    }
  }

  /**
   * Добавление товара в избранное
   */
  async addToFavorites(productId: string): Promise<{ message: string }> {
    try {
      const response = await this.apiClient.post(`/api/products/favorites/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка добавления в избранное:', error);
      throw error;
    }
  }

  /**
   * Удаление товара из избранного
   */
  async removeFromFavorites(productId: string): Promise<{ message: string }> {
    try {
      const response = await this.apiClient.delete(`/api/products/favorites/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка удаления из избранного:', error);
      throw error;
    }
  }
}

export const favoriteService = new FavoriteService();
