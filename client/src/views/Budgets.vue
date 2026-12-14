<script setup>
import { computed } from 'vue'
import { formatMoney } from '../services/format'
const props = defineProps({ expenses: { type: Array, required: true }, totalExpenses: { type: Number, required: true }, user: { type: Object, default: null } })
const monthlyBudget = computed(() => Number(props.user?.preferences?.monthlyBudget ?? 1000))
const currency = computed(() => props.user?.preferences?.currency || 'USD')
const remainingBudget = computed(() => monthlyBudget.value - props.totalExpenses)
const percentageUsed = computed(() => monthlyBudget.value > 0 ? Math.min((props.totalExpenses / monthlyBudget.value) * 100, 100) : 0)
</script>
<template>
  <main class="main-content"><header class="top-header"><div><h1>Budgets</h1><p>Track your spending and manage your budget.</p></div></header>
    <section class="stats-grid">
      <div class="stat-card"><div class="stat-top">Monthly Budget <span>🎯</span></div><h2>{{ formatMoney(monthlyBudget, currency) }}</h2><p>Your planned monthly spending (edit in Settings)</p></div>
      <div class="stat-card"><div class="stat-top">Amount Spent <span>💸</span></div><h2>{{ formatMoney(totalExpenses, currency) }}</h2><p>Across {{ expenses.length }} transactions</p></div>
      <div class="stat-card"><div class="stat-top">Remaining Budget <span>💳</span></div><h2>{{ formatMoney(remainingBudget, currency) }}</h2><p>Available budget balance</p></div>
    </section>
    <section class="table-container"><h3>Monthly Budget Progress</h3><p>{{ percentageUsed.toFixed(1) }}% of your budget used</p><div class="budget-progress"><div class="budget-progress-fill" :style="{ width: `${percentageUsed}%` }"></div></div><p v-if="remainingBudget >= 0">You have {{ formatMoney(remainingBudget, currency) }} remaining.</p><p v-else>You have exceeded your planned budget by {{ formatMoney(Math.abs(remainingBudget), currency) }}.</p></section>
  </main>
</template>
