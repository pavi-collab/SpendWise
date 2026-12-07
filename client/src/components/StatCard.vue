<script setup>
defineProps({
  title: String,
  amount: String,
  description: String,
  icon: String
})
</script>

<template>
  <div class="stat-card">
    <div class="stat-top">
      <span>{{ title }}</span>
      <span class="stat-icon">{{ icon }}</span>
    </div>

    <h2>{{ amount }}</h2>

    <p>{{ description }}</p>
  </div>
</template>