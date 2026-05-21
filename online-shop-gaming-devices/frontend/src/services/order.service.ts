/**
 * Сервис заказов
 * Работа с API для управления заказами
 * Автор: А.С. Испирян
 */

import axios, { AxiosInstance } from 'axios';
import type { Order, CreateOrderDto } from '../types';

export class OrderService {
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
   * Создание нового заказа
   */
  async createOrder(orderData: CreateOrderDto): Promise<Order> {
    try {
      const response = await this.apiClient.post<Order>('/api/orders/create', orderData);
      return response.data;
    } catch (error) {
      console.error('Ошибка создания заказа:', error);
      throw error;
    }
  }

  /**
   * Получение заказов текущего пользователя
   */
  async getMyOrders(): Promise<Order[]> {
    try {
      const response = await this.apiClient.get<Order[]>('/api/orders/my-orders');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения заказов:', error);
      throw error;
    }
  }

  /**
   * Получение всех заказов (для администратора)
   */
  async getAllOrders(): Promise<Order[]> {
    try {
      const response = await this.apiClient.get<Order[]>('/api/orders/all');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения всех заказов:', error);
      throw error;
    }
  }

  /**
   * Получение заказа по ID
   */
  async getOrderById(orderId: number): Promise<Order> {
    try {
      const response = await this.apiClient.get<Order>(`/api/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка получения заказа:', error);
      throw error;
    }
  }

  /**
   * Отмена заказа
   */
  async cancelOrder(orderId: number): Promise<Order> {
    try {
      const response = await this.apiClient.delete<Order>(`/api/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Ошибка отмены заказа:', error);
      throw error;
    }
  }

  /**
   * Обновление статуса заказа (для администратора)
   */
  async updateOrderStatus(orderId: number, status: string): Promise<Order> {
    try {
      const response = await this.apiClient.patch<Order>(`/api/orders/${orderId}/status`, {
        status,
      });
      return response.data;
    } catch (error) {
      console.error('Ошибка обновления статуса:', error);
      throw error;
    }
  }
}

export const orderService = new OrderService();
