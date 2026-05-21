/**
 * Конфигурация маршрутизации
 * Определение всех маршрутов приложения
 * Автор: А.С. Испирян
 */

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../store/auth';

// Lazy loading компонентов
const Home = () => import('../views/Home.vue');
const Products = () => import('../views/Products.vue');
const ProductDetail = () => import('../views/ProductDetail.vue');
const Cart = () => import('../views/Cart.vue');
const Checkout = () => import('../views/Checkout.vue');
const Profile = () => import('../views/Profile.vue');
const Login = () => import('../views/Login.vue');
const Register = () => import('../views/Register.vue');
const AdminDashboard = () => import('../views/admin/Dashboard.vue');
const AdminProducts = () => import('../views/admin/Products.vue');
const AdminOrders = () => import('../views/admin/Orders.vue');
const AdminUsers = () => import('../views/admin/Users.vue');

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { title: 'Главная' },
  },
  {
    path: '/products',
    name: 'Products',
    component: Products,
    meta: { title: 'Каталог товаров' },
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    meta: { title: 'Товар' },
  },
  {
    path: '/cart',
    name: 'Cart',
    component: Cart,
    meta: { title: 'Корзина' },
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout,
    meta: { title: 'Оформление заказа', requiresAuth: true },
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { title: 'Личный кабинет', requiresAuth: true },
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { title: 'Вход', guest: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { title: 'Регистрация', guest: true },
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { title: 'Панель администратора', requiresAuth: true, requiresAdmin: true },
  },
  {
    path: '/admin/products',
    name: 'AdminProducts',
    component: AdminProducts,
    meta: { title: 'Управление товарами', requiresAuth: true, requiresAdmin: true },
  },
  {
    path: '/admin/orders',
    name: 'AdminOrders',
    component: AdminOrders,
    meta: { title: 'Управление заказами', requiresAuth: true, requiresAdmin: true },
  },
  {
    path: '/admin/users',
    name: 'AdminUsers',
    component: AdminUsers,
    meta: { title: 'Управление пользователями', requiresAuth: true, requiresAdmin: true },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
    meta: { title: 'Страница не найдена' },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  },
});

// Navigation Guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  // Установка заголовка страницы
  document.title = `${to.meta.title || 'Онлайн-магазин'} | Gaming Devices`;

  // Проверка аутентификации
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } });
    return;
  }

  // Проверка прав администратора
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next({ name: 'Home' });
    return;
  }

  // Перенаправление авторизованных пользователей со страниц входа/регистрации
  if (to.meta.guest && authStore.isAuthenticated) {
    next({ name: 'Home' });
    return;
  }

  next();
});

export default router;
