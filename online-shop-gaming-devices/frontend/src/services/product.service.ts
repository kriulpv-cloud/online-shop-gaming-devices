/**
 * Сервис товаров
 * Работа с API для управления товарами
 * Автор: А.С. Испирян
 */

import axios, { AxiosInstance } from 'axios';
import type { Product, ProductFilters, ProductFormData } from '../types';

export class ProductService {
  private apiClient: AxiosInstance;
  private cloudinaryUrl: string;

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

    this.cloudinaryUrl = `https://api.cloudinary.com/v1_1/${
      import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    }/image/upload`;
  }

  /**
   * Загрузка изображения в Cloudinary
   */
  private async uploadImagesToCloudinary(imageFile: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', imageFile);
    formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);

    try {
      const response = await axios.post(this.cloudinaryUrl, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data.secure_url;
    } catch (err) {
      console.error('Ошибка загрузки изображения:', err);
      throw err;
    }
  }

  /**
   * Создание нового товара
   */
  async createProduct(
    productData: ProductFormData,
    userId: string,
    userName: string
  ): Promise<Product> {
    try {
      const imageUrls: string[] = [];

      // Загрузка изображений
      if (productData.images && productData.images.length > 0) {
        for (const imageFile of productData.images) {
          const imageUrl = await this.uploadImagesToCloudinary(imageFile);
          imageUrls.push(imageUrl);
        }
      }

      const product = {
        name: productData.name,
        description: productData.description,
        price: productData.price,
        category: productData.category,
        stock: productData.stock,
        specifications: productData.specifications || {},
        images: imageUrls,
        createdBy: {
          id: userId,
          name: userName,
        },
      };

      const response = await this.apiClient.post<Product>('/api/products/create', product);
      return response.data;
    } catch (error) {
      console.error('Ошибка создания товара:', error);
      throw error;
    }
  }

  /**
   * Получение всех товаров с фильтрацией
   */
  async getAllProducts(filters: ProductFilters): Promise<Product[]> {
    try {
      const { category, search, minPrice, maxPrice, sortBy, sortOrder } = filters;

      const params: Record<string, string> = {};

      if (category) params.category = category;
      if (search) params.search = search;
      if (minPrice !== undefined) params.minPrice = minPrice.toString();
      if (maxPrice !== undefined) params.maxPrice = maxPrice.toString();
      if (sortBy) params.sortBy = sortBy;
      if (sortOrder) params.sortOrder = sortOrder;

      const response = await this.apiClient.get<Product[]>('/api/products/get-all', {
        params,
      });
      return response.data;
    } catch (error) {
      console.error('Ошибка получения товаров:', error);
      throw error;
    }
  }

  /**
   * Получение товара по ID
   */
  async getProductById(productId: string): Promise<Product> {
    try {
      const response = await this.apiClient.get<Product>(
        `/api/products/get-product/${productId}`
      );

      if (!response.data) {
        throw new Error('Товар не найден');
      }

      return response.data;
    } catch (err) {
      console.error('Ошибка получения товара:', err);
      throw err;
    }
  }

  /**
   * Получение всех товаров для администратора
   */
  async getAllProductsForAdmin(): Promise<Product[]> {
    try {
      const response = await this.apiClient.get<Product[]>(
        '/api/products/get-all-products-for-admin'
      );
      return response.data;
    } catch (error) {
      console.error('Ошибка получения товаров для админа:', error);
      throw error;
    }
  }
}

export const productService = new ProductService();
