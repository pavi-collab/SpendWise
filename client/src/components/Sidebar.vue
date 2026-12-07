<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

defineProps({
  user: { type: Object, default: null }
})

const emit = defineEmits(['logout'])
const menuOpen = ref(false)

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h2 class="logo">SpendWise.</h2>
      <button
        class="menu-toggle"
        @click="toggleMenu"
        :aria-expanded="menuOpen"
        aria-label="Toggle navigation"
      >
        {{ menuOpen ? '✕' : '☰' }}
      </button>
    </div>

    <div class="sidebar-menu" :class="{ 'menu-open': menuOpen }">
      <p class="menu-label">MENU</p>

      <nav>
        <RouterLink to="/dashboard" active-class="active" @click="closeMenu">▦ Dashboard</RouterLink>
        <RouterLink to="/transactions" active-class="active" @click="closeMenu">↗ Transactions</RouterLink>
        <RouterLink to="/budgets" active-class="active" @click="closeMenu">◷ Budgets</RouterLink>
        <RouterLink to="/reports" active-class="active" @click="closeMenu">▤ Reports</RouterLink>
        <RouterLink to="/settings" active-class="active" @click="closeMenu">⚙ Settings</RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <strong>{{ user?.fullName || 'Personal Finance' }}</strong>
        <p>{{ user?.email || 'Manage your money wisely.' }}</p>
        <button class="logout-button" @click="emit('logout')">Sign out</button>
      </div>
    </div>
  </aside>
</template>
