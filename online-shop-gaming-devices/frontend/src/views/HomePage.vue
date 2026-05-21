<!--
  Домашняя страница
  Автор: А.С. Испирян
-->

<template>
  <div class="home-page">
    <header class="header">
      <div class="container">
        <nav class="navbar">
          <div class="logo">
            <h1>🎮 Gaming Devices</h1>
          </div>
          <ul class="nav-menu">
            <li><router-link to="/home">Главная</router-link></li>
            <li><router-link to="/catalog">Каталог</router-link></li>
            <li><router-link to="/cart">Корзина</router-link></li>
            <li v-if="!isAuthenticated"><router-link to="/auth">Вход</router-link></li>
            <li v-if="isAuthenticated"><router-link to="/profile">Профиль</router-link></li>
            <li v-if="isAdmin"><router-link to="/admin/dashboard">Админ</router-link></li>
          </ul>
        </nav>
      </div>
    </header>

    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Лучшие игровые девайсы</h1>
          <p class="hero-subtitle">
            Профессиональное оборудование для киберспорта и гейминга
          </p>
          <router-link to="/catalog" class="btn btn-primary btn-lg">
            Перейти в каталог
          </router-link>
        </div>
      </div>
    </section>

    <section class="features">
      <div class="container">
        <h2 class="section-title">Почему выбирают нас</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">🚀</div>
            <h3>Быстрая доставка</h3>
            <p>Доставка по всей России за 1-3 дня</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">✅</div>
            <h3>Гарантия качества</h3>
            <p>Только оригинальная продукция</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💰</div>
            <h3>Лучшие цены</h3>
            <p>Конкурентные цены и акции</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🎯</div>
            <h3>Широкий ассортимент</h3>
            <p>Более 1000 товаров в наличии</p>
          </div>
        </div>
      </div>
    </section>

    <section class="categories">
      <div class="container">
        <h2 class="section-title">Категории товаров</h2>
        <div class="categories-grid">
          <div class="category-card" @click="goToCategory('mouse')">
            <h3>🖱️ Мыши</h3>
            <p>Игровые мыши с высокой точностью</p>
          </div>
          <div class="category-card" @click="goToCategory('keyboard')">
            <h3>⌨️ Клавиатуры</h3>
            <p>Механические и мембранные клавиатуры</p>
          </div>
          <div class="category-card" @click="goToCategory('headset')">
            <h3>🎧 Наушники</h3>
            <p>Игровые гарнитуры с объемным звуком</p>
          </div>
          <div class="category-card" @click="goToCategory('mousepad')">
            <h3>📐 Коврики</h3>
            <p>Игровые коврики для мыши</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 Gaming Devices. Все права защищены.</p>
        <p>Разработано А.С. Испиряном</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const isAuthenticated = computed(() => !!localStorage.getItem('accessToken'));
const isAdmin = computed(() => localStorage.getItem('userRole') === 'ADMIN');

const goToCategory = (category: string) => {
  router.push({ path: '/catalog', query: { category } });
};
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

.header {
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0;
}

.logo h1 {
  font-size: 1.5rem;
  color: var(--primary-color);
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-menu a {
  text-decoration: none;
  color: var(--text-primary);
  font-weight: 500;
  transition: color 0.3s;
}

.nav-menu a:hover {
  color: var(--primary-color);
}

.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 6rem 0;
  text-align: center;
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.btn-lg {
  padding: 1rem 2rem;
  font-size: 1.125rem;
}

.features,
.categories {
  padding: 4rem 0;
}

.section-title {
  text-align: center;
  font-size: 2rem;
  margin-bottom: 3rem;
  color: var(--text-primary);
}

.features-grid,
.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card,
.category-card {
  background-color: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
}

.feature-card:hover,
.category-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-lg);
}

.category-card {
  cursor: pointer;
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3,
.category-card h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.feature-card p,
.category-card p {
  color: var(--text-secondary);
}

.footer {
  background-color: var(--dark-color);
  color: white;
  padding: 2rem 0;
  text-align: center;
  margin-top: 4rem;
}

.footer p {
  margin: 0.5rem 0;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .nav-menu {
    gap: 1rem;
    font-size: 0.875rem;
  }

  .features-grid,
  .categories-grid {
    grid-template-columns: 1fr;
  }
}
</style>
