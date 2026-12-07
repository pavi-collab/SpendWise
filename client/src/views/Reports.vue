
<script setup>
import { computed } from 'vue'
import { DEFAULT_PREFERENCES, formatMoney } from '../services/preferences'

const props = defineProps({
  expenses: {
    type: Array,
    required: true
  },
  totalExpenses: {
    type: Number,
    required: true
  },
  preferences: { type: Object, default: () => ({ ...DEFAULT_PREFERENCES }) }
})

const categoryTotals = computed(() => {
  const totals = {}

  props.expenses.forEach(expense => {
    const category = expense.category || 'Other'
    totals[category] =
      (totals[category] || 0) + Number(expense.amount || 0)
  })

  return Object.entries(totals)
    .map(([category, amount]) => ({
      category,
      amount,
      percentage: props.totalExpenses > 0
        ? (amount / props.totalExpenses) * 100
        : 0
    }))
    .sort((a, b) => b.amount - a.amount)
})
</script>

<template>
  <main class="main-content">
    <header class="top-header">
      <div>
        <h1>Reports</h1>
        <p>Understand where your money is going.</p>
      </div>
    </header>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-top">
          Total Spending
          <span>💰</span>
        </div>
        <h2>{{ formatMoney(totalExpenses, preferences.currency) }}</h2>
        <p>Across all recorded expenses</p>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          Transactions
          <span>📊</span>
        </div>
        <h2>{{ expenses.length }}</h2>
        <p>Total recorded transactions</p>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          Categories
          <span>📁</span>
        </div>
        <h2>{{ categoryTotals.length }}</h2>
        <p>Expense categories used</p>
      </div>
    </section>

    <section class="table-container">
      <h3>Spending by Category</h3>

      <div v-if="categoryTotals.length">
        <div
          v-for="item in categoryTotals"
          :key="item.category"
          class="category-report"
        >
          <div class="category-report-header">
            <strong>{{ item.category }}</strong>
            <span>{{ formatMoney(item.amount, preferences.currency) }}</span>
          </div>

          <div class="budget-progress">
            <div
              class="budget-progress-fill"
              :style="{ width: `${item.percentage}%` }"
            ></div>
          </div>

          <p>{{ item.percentage.toFixed(1) }}% of total spending</p>
        </div>
      </div>

      <p v-else>No expense data available yet.</p>
    </section>
  </main>
</template>
