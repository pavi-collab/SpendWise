<script setup>
import { computed } from 'vue'
import StatCard from '../components/StatCard.vue'
import ExpenseTable from '../components/ExpenseTable.vue'
import { formatMoney } from '../services/format'
const props = defineProps({ expenses: { type: Array, required: true }, totalExpenses: { type: Number, required: true }, user: { type: Object, default: null } })
const emit = defineEmits(['add-expense','edit-expense','delete-expense'])
const currency = computed(() => props.user?.preferences?.currency || 'USD')
const budget = computed(() => Number(props.user?.preferences?.monthlyBudget ?? 1000))
</script>
<template>
  <main class="main-content">
    <header class="top-header"><div><h1>Dashboard</h1><p>Welcome back! Here's your financial overview.</p></div><button class="add-button" @click="emit('add-expense')">+ Add Expense</button></header>
    <section class="stats-grid">
      <StatCard title="Total Expenses" :amount="formatMoney(totalExpenses, currency)" :description="`Across ${expenses.length} transactions`" icon="💰" />
      <StatCard title="Monthly Budget" :amount="formatMoney(budget, currency)" description="Your planned spending" icon="🎯" />
      <StatCard title="Remaining Budget" :amount="formatMoney(budget-totalExpenses, currency)" description="Available balance" icon="💳" />
      <StatCard title="Transactions" :amount="String(expenses.length)" description="Recorded expenses" icon="📊" />
    </section>
    <section class="content-section"><ExpenseTable :expenses="expenses" :currency="currency" @edit="emit('edit-expense', $event)" @delete="emit('delete-expense', $event)" /></section>
  </main>
</template>
