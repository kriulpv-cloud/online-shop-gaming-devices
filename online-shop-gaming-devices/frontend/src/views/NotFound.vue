<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>К сожалению, запрашиваемая страница не существует</p>
      <router-link to="/" class="btn btn-primary btn-lg">
        Вернуться на главную
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
// Страница 404
</script>

<style scoped>
.not-found-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  color: white;
  text-align: center;
}

.not-found-content h1 {
  font-size: 8rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
}

.not-found-content h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: white;
}

.not-found-content p {
  font-size: 1.125rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}
</style>
