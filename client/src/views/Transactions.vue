<script setup>
import { computed } from 'vue'
import ExpenseTable from '../components/ExpenseTable.vue'
const props = defineProps({ expenses: { type: Array, required: true }, user: { type: Object, default: null } })
const emit = defineEmits(['edit-expense','delete-expense'])
const currency = computed(() => props.user?.preferences?.currency || 'USD')
</script>
<template>
  <main class="main-content"><header class="top-header"><div><h1>Transactions</h1><p>View and manage all your expenses.</p></div></header>
    <section class="stats-grid"><div class="stat-card"><div class="stat-top">Total Transactions <span>📊</span></div><h2>{{ expenses.length }}</h2><p>All recorded expenses</p></div></section>
    <section class="content-section"><ExpenseTable :expenses="expenses" :currency="currency" @edit="emit('edit-expense', $event)" @delete="emit('delete-expense', $event)" /></section>
  </main>
</template>
