<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { registerAccount } from '../services/auth'

const router = useRouter()
const fullName = ref('')
const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)

const passwordsMatch = computed(
  () => !confirmPassword.value || password.value === confirmPassword.value
)

async function submitRegistration() {
  errorMessage.value = ''

  if (password.value.length < 8) {
    errorMessage.value = 'Password must contain at least 8 characters.'
    return
  }

  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Passwords do not match.'
    return
  }

  isSubmitting.value = true

  try {
    await registerAccount({
      fullName: fullName.value,
      username: username.value,
      email: email.value,
      password: password.value
    })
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
      <p class="auth-eyebrow">START YOUR FINANCIAL JOURNEY</p>
      <h1>Create your account</h1>
      <p class="auth-subtitle">Your finances, organized in one place.</p>

      <form class="auth-form" @submit.prevent="submitRegistration">
        <label for="register-name">Full name</label>
        <input id="register-name" v-model.trim="fullName" autocomplete="name" placeholder="Your full name" maxlength="80" required />

        <label for="register-username">Username</label>
        <input id="register-username" v-model.trim="username" autocomplete="username" placeholder="Choose a username" minlength="3" maxlength="24" required />

        <label for="register-email">Email address</label>
        <input id="register-email" v-model.trim="email" type="email" autocomplete="email" placeholder="you@example.com" required />

        <label for="register-password">Password</label>
        <input id="register-password" v-model="password" type="password" autocomplete="new-password" placeholder="At least 8 characters" minlength="8" required />

        <label for="register-confirm">Confirm password</label>
        <input id="register-confirm" v-model="confirmPassword" type="password" autocomplete="new-password" placeholder="Enter your password again" required />
        <p v-if="confirmPassword && !passwordsMatch" class="field-hint">Passwords do not match.</p>

        <p v-if="errorMessage" class="auth-error" role="alert">{{ errorMessage }}</p>

        <button class="auth-submit" type="submit" :disabled="isSubmitting || !passwordsMatch">
          {{ isSubmitting ? 'Creating account...' : 'Create Account' }}
        </button>
      </form>

      <p class="auth-switch">
        Already have an account?
        <RouterLink to="/login">Sign in</RouterLink>
      </p>
    </section>
  </main>
</template>
