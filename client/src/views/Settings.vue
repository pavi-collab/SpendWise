<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { authState, updateProfile, updatePreferences } from '../services/auth'

const user = computed(() => authState.user)
const profile = reactive({ fullName: '', username: '', email: '' })
const prefs = reactive({ currency: 'USD', theme: 'light', monthlyBudget: 1000 })
const profileMessage = ref('')
const preferenceMessage = ref('')
const errorMessage = ref('')
const savingProfile = ref(false)
const savingPreferences = ref(false)
const currencies = [
  { value: 'USD', label: 'US Dollar ($)' }, { value: 'INR', label: 'Indian Rupee (₹)' },
  { value: 'EUR', label: 'Euro (€)' }, { value: 'GBP', label: 'British Pound (£)' },
  { value: 'CAD', label: 'Canadian Dollar (CA$)' }
]
watch(user, (value) => {
  if (!value) return
  profile.fullName = value.fullName || ''; profile.username = value.username || ''; profile.email = value.email || ''
  Object.assign(prefs, value.preferences || { currency: 'USD', theme: 'light', monthlyBudget: 1000 })
}, { immediate: true, deep: true })
async function saveProfile() {
  savingProfile.value = true; errorMessage.value = ''; profileMessage.value = ''
  try { await updateProfile({ ...profile }); profileMessage.value = 'Profile updated successfully.' }
  catch (e) { errorMessage.value = e.message }
  finally { savingProfile.value = false }
}
async function savePreferences() {
  savingPreferences.value = true; errorMessage.value = ''; preferenceMessage.value = ''
  try {
    await updatePreferences({ ...prefs, monthlyBudget: Number(prefs.monthlyBudget) })
    document.documentElement.dataset.theme = prefs.theme
    preferenceMessage.value = 'Preferences saved successfully.'
  } catch (e) { errorMessage.value = e.message }
  finally { savingPreferences.value = false }
}
const created = computed(() => user.value?.createdAt ? new Date(user.value.createdAt).toLocaleDateString() : '—')
</script>

<template>
  <main class="main-content settings-page">
    <header class="top-header"><div><h1>Settings</h1><p>Manage your profile, budget and application preferences.</p></div></header>
    <p v-if="errorMessage" class="settings-alert error" role="alert">{{ errorMessage }}</p>
    <section class="table-container settings-section">
      <h3>Personal Profile</h3><p class="settings-description">Update the information associated with your account.</p>
      <form class="settings-form" @submit.prevent="saveProfile">
        <label>Full name<input v-model.trim="profile.fullName" maxlength="80" required /></label>
        <label>Username<input v-model.trim="profile.username" minlength="3" maxlength="24" required /></label>
        <label>Email address<input v-model.trim="profile.email" type="email" required /></label>
        <div class="settings-meta">Account created: {{ created }}</div>
        <p v-if="profileMessage" class="settings-alert success">{{ profileMessage }}</p>
        <button class="add-button settings-save" type="submit" :disabled="savingProfile">{{ savingProfile ? 'Saving...' : 'Save Profile' }}</button>
      </form>
    </section>
    <section class="table-container settings-section">
      <h3>Application Preferences</h3><p class="settings-description">Your choices are saved to your account and restored when you sign in again.</p>
      <form class="settings-form" @submit.prevent="savePreferences">
        <label>Display currency<select v-model="prefs.currency"><option v-for="item in currencies" :key="item.value" :value="item.value">{{ item.label }}</option></select></label>
        <label>Appearance<select v-model="prefs.theme"><option value="light">Light mode</option><option value="dark">Dark mode</option></select></label>
        <label>Monthly budget<input v-model.number="prefs.monthlyBudget" type="number" min="0" step="0.01" required /></label>
        <p class="settings-description">Changing the currency changes the displayed currency format; it does not perform live exchange-rate conversion of existing expense amounts.</p>
        <p v-if="preferenceMessage" class="settings-alert success">{{ preferenceMessage }}</p>
        <button class="add-button settings-save" type="submit" :disabled="savingPreferences">{{ savingPreferences ? 'Saving...' : 'Save Preferences' }}</button>
      </form>
    </section>
  </main>
</template>
