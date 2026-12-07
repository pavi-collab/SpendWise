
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
  preferences: {
    type: Object,
    default: () => ({ ...DEFAULT_PREFERENCES })
  }
})

const monthlyBudget = computed(() => Number(props.preferences.monthlyBudget ?? 1000))

const remainingBudget = computed(() =>
  monthlyBudget.value - props.totalExpenses
)

const percentageUsed = computed(() =>
  Math.min((monthlyBudget.value > 0 ? props.totalExpenses / monthlyBudget.value : (props.totalExpenses > 0 ? 1 : 0)) * 100, 100)
)
</script>

<template>
  <main class="main-content">
    <header class="top-header">
      <div>
        <h1>Budgets</h1>
        <p>Track your spending and manage your budget.</p>
      </div>
    </header>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-top">
          Monthly Budget
          <span>🎯</span>
        </div>
        <h2>{{ formatMoney(monthlyBudget, preferences.currency) }}</h2>
        <p>Your planned monthly spending</p>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          Amount Spent
          <span>💸</span>
        </div>
        <h2>{{ formatMoney(totalExpenses, preferences.currency) }}</h2>
        <p>Across {{ expenses.length }} transactions</p>
      </div>

      <div class="stat-card">
        <div class="stat-top">
          Remaining Budget
          <span>💳</span>
        </div>
        <h2>{{ formatMoney(remainingBudget, preferences.currency) }}</h2>
        <p>Available budget balance</p>
      </div>
    </section>

    <section class="table-container">
      <h3>Monthly Budget Progress</h3>

      <p>
        {{ percentageUsed.toFixed(1) }}% of your budget used
      </p>

      <div class="budget-progress">
        <div
          class="budget-progress-fill"
          :style="{ width: `${percentageUsed}%` }"
        ></div>
      </div>

      <p v-if="remainingBudget >= 0">
        You have {{ formatMoney(remainingBudget, preferences.currency) }} remaining.
      </p>

      <p v-else>
        You have exceeded your planned budget by
        {{ formatMoney(Math.abs(remainingBudget), preferences.currency) }}.
      </p>
    </section>
  </main>
</template>
