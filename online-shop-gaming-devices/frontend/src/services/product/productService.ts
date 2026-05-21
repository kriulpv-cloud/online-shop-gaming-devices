/**
 * Сервис товаров
 * Автор: А.С. Испирян
 */

import axios, { type AxiosInstance } from 'axios';
import type { Product, ProductFormData, Device, ProductFilters } from '@/types/productTypes';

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

    this.cloudinaryUrl = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`;
  }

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

  public async createProduct(
    productData: ProductFormData,
    userId: string,
    userName: string
  ): Promise<Product> {
    try {
      const imageUrls: string[] = [];

      if (productData.images && productData.images.length > 0) {
        for (const imageFile of productData.images) {
          const imageUrl = await this.uploadImagesToCloudinary(imageFile);
          imageUrls.push(imageUrl);
        }
      }

      const product: Omit<Product, 'id'> = {
        name: productData.name,
        description: productData.description,
        price: productData.price,
        category: productData.category,
        stock: productData.stock,
        specifications: productData.specifications || {},
        images: imageUrls,
        createdAt: new Date(),
        createdBy: {
          id: userId,
          name: userName,
        },
        rating: 0,
      };

      const response = await this.apiClient.post<Product>('api/products/create', product);
      return response.data;
    } catch (error) {
      console.error('Ошибка создания товара:', error);
      throw error;
    }
  }

  public async createProductSimple(productData: any): Promise<Product> {
    try {
      const response = await this.apiClient.post<Product>('api/products/create', productData);
      return response.data;
    } catch (error) {
      console.error('Ошибка создания товара:', error);
      throw error;
    }
  }

  public async getAllProducts(filters: ProductFilters): Promise<Device[]> {
    try {
      const { category, search } = filters;
      const params: Record<string, string> = {};

      if (category) {
        params.category = category;
      }

      if (search) {
        params.search = search;
      }

      const response = await this.apiClient.get<Device[]>('api/products/get-all', { params });
      return response.data;
    } catch (error) {
      console.error('Ошибка получения товаров:', error);
      throw error;
    }
  }

  public async getProductById(productId: string): Promise<Product> {
    try {
      const response = await this.apiClient.get<Product>(`api/products/get-product/${productId}`);
      if (!response.data) {
        throw new Error('Товар не найден');
      }
      return response.data;
    } catch (err) {
      console.error('Ошибка получения товара:', err);
      throw err;
    }
  }

  public async getAllProductsForAdmin(): Promise<Device[]> {
    try {
      const response = await this.apiClient.get<Device[]>('api/products/get-all-products-for-admin');
      return response.data;
    } catch (error) {
      console.error('Ошибка получения товаров для админа:', error);
      throw error;
    }
  }
}

export const productService = new ProductService();
