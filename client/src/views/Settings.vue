<script setup>
import { ref, watch } from 'vue'
import { updateAccountProfile, updateAccountPreferences } from '../services/auth'
import { DEFAULT_PREFERENCES, formatMoney } from '../services/preferences'

const props = defineProps({ user: { type: Object, default: null } })

const isEditingProfile = ref(false)
const isSavingProfile = ref(false)
const isSavingPreferences = ref(false)
const profileError = ref('')
const profileSuccess = ref('')
const preferencesError = ref('')
const preferencesSuccess = ref('')
const profileForm = ref({ fullName: '', username: '', email: '' })
const preferencesForm = ref({ ...DEFAULT_PREFERENCES })

function loadProfile(user) {
  profileForm.value = {
    fullName: user?.fullName || '',
    username: user?.username || '',
    email: user?.email || ''
  }
}

function loadPreferences(user) {
  preferencesForm.value = {
    ...DEFAULT_PREFERENCES,
    ...(user?.preferences || {})
  }
}

watch(() => props.user, (user) => {
  loadProfile(user)
  loadPreferences(user)
}, { immediate: true, deep: true })

function cancelProfileEdit() {
  loadProfile(props.user)
  isEditingProfile.value = false
  profileError.value = ''
}

async function saveProfile() {
  profileError.value = ''
  profileSuccess.value = ''
  isSavingProfile.value = true
  try {
    await updateAccountProfile(profileForm.value)
    isEditingProfile.value = false
    profileSuccess.value = 'Your account details have been updated.'
  } catch (error) {
    profileError.value = error.message || 'Could not update your profile.'
  } finally {
    isSavingProfile.value = false
  }
}

async function savePreferences() {
  preferencesError.value = ''
  preferencesSuccess.value = ''
  isSavingPreferences.value = true
  try {
    await updateAccountPreferences({
      monthlyBudget: Number(preferencesForm.value.monthlyBudget),
      currency: preferencesForm.value.currency,
      theme: preferencesForm.value.theme
    })
    preferencesSuccess.value = 'Your preferences have been saved.'
  } catch (error) {
    preferencesError.value = error.message || 'Could not save your preferences.'
  } finally {
    isSavingPreferences.value = false
  }
}

function resetPreferences() {
  loadPreferences(props.user)
  preferencesError.value = ''
  preferencesSuccess.value = ''
}
</script>

<template>
  <main class="main-content">
    <header class="top-header">
      <div>
        <h1>Settings</h1>
        <p>Manage your account, budget and application preferences.</p>
      </div>
    </header>

    <section class="table-container settings-section">
      <div class="settings-heading-row">
        <div>
          <h3>Account</h3>
          <p class="settings-description">Your personal profile information.</p>
        </div>
        <button v-if="!isEditingProfile" class="profile-edit-button" @click="isEditingProfile = true; profileSuccess = ''; profileError = ''">Edit Profile</button>
      </div>

      <div class="account-profile">
        <div class="account-avatar">{{ (user?.fullName || 'U').charAt(0).toUpperCase() }}</div>
        <div class="account-profile-name">
          <strong>{{ user?.fullName || 'User' }}</strong>
          <p>@{{ user?.username || 'username' }}</p>
        </div>
      </div>

      <form v-if="isEditingProfile" class="profile-form" @submit.prevent="saveProfile">
        <label>Full name<input v-model.trim="profileForm.fullName" type="text" maxlength="80" required autocomplete="name" /></label>
        <label>Username<input v-model.trim="profileForm.username" type="text" minlength="3" maxlength="24" pattern="[a-zA-Z0-9_.-]+" required autocomplete="username" /></label>
        <label>Email address<input v-model.trim="profileForm.email" type="email" required autocomplete="email" /></label>
        <p class="profile-help">Username must be 3–24 characters. Letters, numbers, dots, underscores and hyphens are allowed.</p>
        <p v-if="profileError" class="profile-feedback profile-error" role="alert">{{ profileError }}</p>
        <div class="profile-actions">
          <button class="profile-save-button" type="submit" :disabled="isSavingProfile">{{ isSavingProfile ? 'Saving...' : 'Save Profile' }}</button>
          <button class="profile-cancel-button" type="button" :disabled="isSavingProfile" @click="cancelProfileEdit">Cancel</button>
        </div>
      </form>

      <template v-else>
        <div class="settings-item"><strong>Full name</strong><p>{{ user?.fullName || 'Not available' }}</p></div>
        <div class="settings-item"><strong>Username</strong><p>@{{ user?.username || 'Not available' }}</p></div>
        <div class="settings-item"><strong>Email address</strong><p class="account-email-value">{{ user?.email || 'Not available' }}</p></div>
        <div class="settings-item"><strong>Account created</strong><p>{{ user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Not available' }}</p></div>
      </template>
      <p v-if="profileSuccess" class="profile-feedback profile-success" role="status">{{ profileSuccess }}</p>
    </section>

    <section class="table-container settings-section">
      <h3>Preferences</h3>
      <p class="settings-description settings-intro">Customize how SpendWise displays and tracks your finances.</p>

      <form class="preferences-form" @submit.prevent="savePreferences">
        <div class="preference-field">
          <label for="monthly-budget">Monthly budget</label>
          <p>Set your spending target. This updates the Dashboard, Budgets and Reports.</p>
          <div class="budget-input-wrap">
            <span>{{ preferencesForm.currency }}</span>
            <input id="monthly-budget" v-model.number="preferencesForm.monthlyBudget" type="number" min="0" max="1000000000" step="0.01" required />
          </div>
          <small>Current target: {{ formatMoney(preferencesForm.monthlyBudget, preferencesForm.currency) }}</small>
        </div>

        <div class="preference-field">
          <label for="currency">Display currency</label>
          <p>Choose the currency symbol and formatting used throughout the app.</p>
          <select id="currency" v-model="preferencesForm.currency">
            <option value="USD">USD — US Dollar ($)</option>
            <option value="CAD">CAD — Canadian Dollar (CA$)</option>
            <option value="EUR">EUR — Euro (€)</option>
            <option value="GBP">GBP — British Pound (£)</option>
            <option value="INR">INR — Indian Rupee (₹)</option>
          </select>
          <small>Display formatting only; no exchange-rate conversion is performed.</small>
        </div>

        <div class="preference-field">
          <label for="theme">Appearance</label>
          <p>Choose the look of your SpendWise workspace.</p>
          <select id="theme" v-model="preferencesForm.theme">
            <option value="light">Light mode</option>
            <option value="dark">Dark mode</option>
          </select>
        </div>

        <p v-if="preferencesError" class="profile-feedback profile-error" role="alert">{{ preferencesError }}</p>
        <p v-if="preferencesSuccess" class="profile-feedback profile-success" role="status">{{ preferencesSuccess }}</p>
        <div class="profile-actions">
          <button class="profile-save-button" type="submit" :disabled="isSavingPreferences">{{ isSavingPreferences ? 'Saving...' : 'Save Preferences' }}</button>
          <button class="profile-cancel-button" type="button" :disabled="isSavingPreferences" @click="resetPreferences">Reset</button>
        </div>
      </form>
    </section>

    <section class="table-container settings-section">
      <h3>Application Information</h3>
      <div class="settings-item"><strong>Application name</strong><p>SpendWise Personal Finance Tracker</p></div>
      <div class="settings-item"><strong>Database</strong><p>MongoDB — account and expense data are stored securely.</p></div>
      <div class="settings-item"><strong>Version</strong><p>1.0.0</p></div>
    </section>
  </main>
</template>
