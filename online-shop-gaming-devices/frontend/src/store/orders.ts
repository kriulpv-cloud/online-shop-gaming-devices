/**
 * Store заказов
 * Управление состоянием заказов пользователя
 * Автор: А.С. Испирян
 */

import { defineStore } from 'pinia';
import { ref } from 'vue';
import { orderService } from '../services/order.service';
import type { Order, CreateOrderDto } from '../types';

export const useOrdersStore = defineStore('orders', () => {
  // State
  const orders = ref<Order[]>([]);
  const currentOrder = ref<Order | null>(null);
  const loading = ref(false);
  const error = ref('');

  // Actions
  const fetchOrders = async () => {
    loading.value = true;
    error.value = '';

    try {
      orders.value = await orderService.getMyOrders();
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки заказов';
    } finally {
      loading.value = false;
    }
  };

  const fetchOrderById = async (orderId: number) => {
    loading.value = true;
    error.value = '';

    try {
      currentOrder.value = await orderService.getOrderById(orderId);
    } catch (err: any) {
      error.value = err.message || 'Ошибка загрузки заказа';
    } finally {
      loading.value = false;
    }
  };

  const createOrder = async (orderData: CreateOrderDto) => {
    loading.value = true;
    error.value = '';

    try {
      const order = await orderService.createOrder(orderData);
      orders.value.unshift(order);
      return { success: true, order };
    } catch (err: any) {
      error.value = err.message || 'Ошибка создания заказа';
      return { success: false, error: error.value };
    } finally {
      loading.value = false;
    }
  };

  const cancelOrder = async (orderId: number) => {
    loading.value = true;
    error.value = '';

    try {
      await orderService.cancelOrder(orderId);
      await fetchOrders();
      return { success: true };
    } catch (err: any) {
      error.value = err.message || 'Ошибка отмены заказа';
      return { success: false };
    } finally {
      loading.value = false;
    }
  };

  return {
    // State
    orders,
    currentOrder,
    loading,
    error,
    // Actions
    fetchOrders,
    fetchOrderById,
    createOrder,
    cancelOrder,
  };
});
