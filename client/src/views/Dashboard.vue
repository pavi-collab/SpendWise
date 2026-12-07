
<script setup>
import StatCard from '../components/StatCard.vue'
import ExpenseTable from '../components/ExpenseTable.vue'
import { DEFAULT_PREFERENCES, formatMoney } from '../services/preferences'

defineProps({
  expenses: { type: Array, required: true },
  totalExpenses: { type: Number, required: true },
  preferences: { type: Object, default: () => ({ ...DEFAULT_PREFERENCES }) }
})

const emit = defineEmits([
  'add-expense',
  'edit-expense',
  'delete-expense'
])
</script>

<template>
  <main class="main-content">
    <header class="top-header">
      <div>
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your financial overview.</p>
      </div>

      <button class="add-button" @click="emit('add-expense')">
        + Add Expense
      </button>
    </header>

    <section class="stats-grid">
      <StatCard
        title="Total Expenses"
        :amount="formatMoney(totalExpenses, preferences.currency)"
        :description="`Across ${expenses.length} transactions`"
        icon="💰"
      />

      <StatCard
        title="Monthly Budget"
        :amount="formatMoney(preferences.monthlyBudget, preferences.currency)"
        description="Your planned spending"
        icon="🎯"
      />

      <StatCard
        title="Remaining Budget"
        :amount="formatMoney(preferences.monthlyBudget - totalExpenses, preferences.currency)"
        description="Available balance"
        icon="💳"
      />

      <StatCard
        title="Transactions"
        :amount="String(expenses.length)"
        description="Recorded expenses"
        icon="📊"
      />
    </section>

    <section class="content-section">
      <ExpenseTable
        :expenses="expenses"
        :currency="preferences.currency"
        @edit="emit('edit-expense', $event)"
        @delete="emit('delete-expense', $event)"
      />
    </section>
  </main>
</template>
