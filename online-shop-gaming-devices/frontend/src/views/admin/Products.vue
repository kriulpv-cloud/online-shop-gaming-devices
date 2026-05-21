<template>
  <div class="admin-products">
    <div class="admin-header">
      <h1>Управление товарами</h1>
      <router-link to="/admin" class="btn btn-secondary">Назад</router-link>
    </div>

    <div class="admin-content">
      <div class="content-header">
        <h2>Список товаров</h2>
        <button @click="showCreateForm = true" class="btn btn-primary">
          Добавить товар
        </button>
      </div>

      <div v-if="loading" class="loading-container">
        <div class="loading"></div>
      </div>

      <div v-else class="products-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Изображение</th>
              <th>Название</th>
              <th>Категория</th>
              <th>Цена</th>
              <th>Наличие</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td>{{ product.id.substring(0, 8) }}</td>
              <td>
                <img :src="product.images[0]" :alt="product.name" class="product-thumb" />
              </td>
              <td>{{ product.name }}</td>
              <td>{{ product.category }}</td>
              <td>{{ formatPrice(product.price) }} ₽</td>
              <td>{{ product.stock }} шт.</td>
              <td>
                <button @click="viewProduct(product.id)" class="btn btn-sm btn-secondary">
                  Просмотр
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Модальное окно создания товара -->
    <div v-if="showCreateForm" class="modal" @click.self="closeCreateForm">
      <div class="modal-content large">
        <div class="modal-header">
          <h3>Добавить товар</h3>
          <button @click="closeCreateForm" class="btn-close">&times;</button>
        </div>
        
        <form @submit.prevent="createProduct" class="product-form">
          <div class="form-group">
            <label>Название товара *</label>
            <input v-model="newProduct.name" type="text" required placeholder="Например: Logitech G Pro X" />
          </div>

          <div class="form-group">
            <label>Описание *</label>
            <textarea v-model="newProduct.description" required rows="4" placeholder="Подробное описание товара"></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Цена (₽) *</label>
              <input v-model.number="newProduct.price" type="number" required min="0" placeholder="12990" />
            </div>

            <div class="form-group">
              <label>Категория *</label>
              <select v-model="newProduct.category" required>
                <option value="">Выберите категорию</option>
                <option value="Мыши">Мыши</option>
                <option value="Клавиатуры">Клавиатуры</option>
                <option value="Наушники">Наушники</option>
                <option value="Коврики">Коврики</option>
                <option value="Мониторы">Мониторы</option>
              </select>
            </div>

            <div class="form-group">
              <label>Количество *</label>
              <input v-model.number="newProduct.stock" type="number" required min="0" placeholder="10" />
            </div>
          </div>

          <div class="form-group">
            <label>Изображения (URL, по одному на строку) *</label>
            <textarea v-model="imagesText" rows="3" placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"></textarea>
          </div>

          <div class="form-group">
            <label>Характеристики (JSON)</label>
            <textarea v-model="specificationsText" rows="6" placeholder='{"brand": "Logitech", "model": "G Pro X"}'></textarea>
          </div>

          <div v-if="error" class="error-message">{{ error }}</div>

          <div class="form-actions">
            <button type="button" @click="closeCreateForm" class="btn btn-secondary">
              Отмена
            </button>
            <button type="submit" class="btn btn-primary" :disabled="creating">
              {{ creating ? 'Создание...' : 'Создать товар' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { productService } from '../../services/product.service';
import { useAuthStore } from '../../store/auth';
import type { Product } from '../../types';

const router = useRouter();
const authStore = useAuthStore();

const products = ref<Product[]>([]);
const loading = ref(false);
const showCreateForm = ref(false);
const creating = ref(false);
const error = ref('');

const newProduct = ref({
  name: '',
  description: '',
  price: 0,
  category: '',
  stock: 0,
});

const imagesText = ref('');
const specificationsText = ref('{"brand": "", "model": ""}');

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price);
};

const viewProduct = (id: string) => {
  router.push(`/products/${id}`);
};

const closeCreateForm = () => {
  showCreateForm.value = false;
  error.value = '';
  newProduct.value = {
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
  };
  imagesText.value = '';
  specificationsText.value = '{"brand": "", "model": ""}';
};

const createProduct = async () => {
  error.value = '';
  creating.value = true;

  try {
    // Парсим изображения
    const images = imagesText.value
      .split('\n')
      .map(url => url.trim())
      .filter(url => url.length > 0);

    if (images.length === 0) {
      error.value = 'Добавьте хотя бы одно изображение';
      creating.value = false;
      return;
    }

    // Парсим характеристики
    let specifications = {};
    try {
      specifications = JSON.parse(specificationsText.value);
    } catch (e) {
      error.value = 'Неверный формат JSON в характеристиках';
      creating.value = false;
      return;
    }

    // Создаем товар
    const productData = {
      ...newProduct.value,
      images,
      specifications,
      createdBy: {
        id: authStore.user?.id?.toString() || '1',
        name: authStore.user?.name || 'Администратор'
      }
    };

    await productService.createProductSimple(productData);
    
    // Обновляем список товаров
    products.value = await productService.getAllProductsForAdmin();
    
    // Закрываем форму
    closeCreateForm();
  } catch (err: any) {
    console.error('Ошибка создания товара:', err);
    error.value = err.response?.data?.message || 'Ошибка при создании товара';
  } finally {
    creating.value = false;
  }
};

onMounted(async () => {
  loading.value = true;
  try {
    products.value = await productService.getAllProductsForAdmin();
  } catch (err) {
    console.error('Ошибка загрузки товаров:', err);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.admin-products {
  min-height: 100vh;
  background: var(--bg-secondary);
}

.admin-header {
  background: white;
  padding: 1.5rem 2rem;
  box-shadow: var(--shadow);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.admin-header h1 {
  margin: 0;
}

.admin-content {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.products-table {
  background: white;
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: var(--gray-100);
}

th {
  padding: 1rem;
  text-align: left;
  font-weight: 600;
  color: var(--text-primary);
}

td {
  padding: 1rem;
  border-top: 1px solid var(--border-color);
}

.product-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: var(--border-radius-sm);
}

.loading-container {
  display: flex;
  justify-content: center;
  padding: 4rem 0;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  overflow-y: auto;
  padding: 2rem;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: var(--border-radius);
  max-width: 500px;
  width: 100%;
  position: relative;
}

.modal-content.large {
  max-width: 800px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.modal-header h3 {
  margin: 0;
}

.btn-close {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: var(--text-secondary);
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.btn-close:hover {
  background: var(--gray-100);
  color: var(--text-primary);
}

.product-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 600;
  color: var(--text-primary);
}

.form-group input,
.form-group textarea,
.form-group select {
  padding: 0.75rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius-sm);
  font-size: 1rem;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--primary);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.error-message {
  padding: 0.75rem;
  background: #fee;
  color: #c33;
  border-radius: var(--border-radius-sm);
  font-size: 0.9rem;
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
