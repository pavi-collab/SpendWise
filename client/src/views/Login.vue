<script setup>
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { loginAccount } from '../services/auth'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

async function submitLogin() {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    await loginAccount({ email: email.value, password: password.value })
    router.replace('/dashboard')
  } catch (error) {
    errorMessage.value = error.message
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <RouterLink to="/login" class="auth-brand">SpendWise.</RouterLink>
      <p class="auth-eyebrow">PERSONAL FINANCE TRACKER</p>
      <h1>Welcome back</h1>
      <p class="auth-subtitle">Sign in to manage your money wisely.</p>

      <form class="auth-form" @submit.prevent="submitLogin">
        <label for="login-email">Email address</label>
        <input id="login-email" v-model.trim="email" type="email" autocomplete="email" placeholder="you@example.com" required />

        <label for="login-password">Password</label>
        <input id="login-password" v-model="password" type="password" autocomplete="current-password" placeholder="Enter your password" required />

        <p v-if="errorMessage" class="auth-error" role="alert">{{ errorMessage }}</p>

        <button class="auth-submit" type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <p class="auth-switch">
        Don't have an account?
        <RouterLink to="/register">Create one</RouterLink>
      </p>
    </section>
  </main>
</template>
