<script setup>
import { ref, computed, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'

import Sidebar from './components/Sidebar.vue'
import AddExpenseModal from './components/AddExpenseModel.vue'
import { authState, authFetch, clearSession } from './services/auth'

const route = useRoute()
const showModal = ref(false)
const expenses = ref([])
const selectedExpense = ref(null)
const isLoading = ref(false)
const apiError = ref('')

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  'https://spendwise-api-dvyi.onrender.com'
).replace(/\/$/, '')

const API_URL = `${API_BASE_URL}/api/expenses`
const isAuthenticated = computed(() => Boolean(authState.user))

watch(
  () => authState.user?.preferences?.theme,
  (theme) => {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light'
  },
  { immediate: true }
)

async function fetchExpenses() {
  if (!authState.token) {
    expenses.value = []
    return
  }

  isLoading.value = true
  apiError.value = ''

  try {
    const response = await authFetch(API_URL)
    if (!response.ok) throw new Error(`Request failed (${response.status})`)
    expenses.value = await response.json()
  } catch (error) {
    console.error('Error loading expenses:', error)
    apiError.value = error.message || 'Could not load expenses.'
  } finally {
    isLoading.value = false
  }
}

watch(
  () => authState.user,
  (user) => {
    if (user) fetchExpenses()
    else expenses.value = []
  },
  { immediate: true }
)

watch(
  () => route.fullPath,
  () => {
    showModal.value = false
  }
)

const totalExpenses = computed(() =>
  expenses.value.reduce(
    (total, expense) => total + Number(expense.amount || 0),
    0
  )
)

function openAddModal() {
  selectedExpense.value = null
  showModal.value = true
}

function editExpense(expense) {
  selectedExpense.value = expense
  showModal.value = true
}

async function saveExpense(expenseData) {
  try {
    const isEditing = Boolean(selectedExpense.value)
    const url = isEditing ? `${API_URL}/${selectedExpense.value._id}` : API_URL

    const response = await authFetch(url, {
      method: isEditing ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expenseData)
    })

    const data = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(data.message || 'Failed to save expense')

    if (isEditing) {
      const index = expenses.value.findIndex(item => item._id === data._id)
      if (index !== -1) expenses.value[index] = data
    } else {
      expenses.value.unshift(data)
    }

    showModal.value = false
    selectedExpense.value = null
    apiError.value = ''
  } catch (error) {
    console.error('Error saving expense:', error)
    alert(`Could not save expense: ${error.message}`)
  }
}

async function deleteExpense(id) {
  if (!confirm('Are you sure you want to delete this expense?')) return

  try {
    const response = await authFetch(`${API_URL}/${id}`, { method: 'DELETE' })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(data.message || 'Failed to delete expense')

    expenses.value = expenses.value.filter(expense => expense._id !== id)
    apiError.value = ''
  } catch (error) {
    console.error('Error deleting expense:', error)
    alert(`Could not delete expense: ${error.message}`)
  }
}

function logout() {
  clearSession()
  expenses.value = []
  window.location.assign('/login')
}
</script>

<template>
  <div v-if="isAuthenticated" class="app-layout">
    <Sidebar :user="authState.user" @logout="logout" />

    <div class="app-main">
      <p v-if="isLoading" class="api-message api-loading" role="status">
        Loading your expenses...
      </p>

      <p v-else-if="apiError" class="api-message api-error" role="alert">
        {{ apiError }}
        <button class="api-retry" @click="fetchExpenses">Try again</button>
      </p>

      <RouterView v-slot="{ Component }">
        <component
          :is="Component"
          :expenses="expenses"
          :total-expenses="totalExpenses"
          :user="authState.user"
          :preferences="authState.user?.preferences"
          @add-expense="openAddModal"
          @edit-expense="editExpense"
          @delete-expense="deleteExpense"
        />
      </RouterView>
    </div>

    <AddExpenseModal
      v-if="showModal"
      :expense="selectedExpense"
      @close="showModal = false"
      @save="saveExpense"
    />
  </div>

  <RouterView v-else />
</template>
