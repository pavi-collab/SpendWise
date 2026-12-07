
<script setup>
import { formatMoney } from '../services/preferences'
const props = defineProps({
  expenses: {
    type: Array,
    required: true
  },
  currency: { type: String, default: 'USD' }
})

const emit = defineEmits(['edit', 'delete'])
</script>

<template>
  <div class="table-container">
    <h3>Recent Transactions</h3>

    <table>
      <thead>
        <tr>
          <th>Expense</th>
          <th>Category</th>
          <th>Payment</th>
          <th>Amount</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="expense in expenses" :key="expense._id">
          <td>{{ expense.title }}</td>
          <td>{{ expense.category }}</td>
          <td>{{ expense.paymentMethod }}</td>
          <td>{{ formatMoney(expense.amount, currency) }}</td>
          <td>
            <button
              class="edit-btn"
              @click="emit('edit', expense)"
            >
              Edit
            </button>

            <button
              class="delete-btn"
              @click="emit('delete', expense._id)"
            >
              Delete
            </button>
          </td>
        </tr>

        <tr v-if="expenses.length === 0">
          <td colspan="5">No expenses recorded yet.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.edit-btn,
.delete-btn {
  padding: 7px 12px;
  margin-right: 6px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.edit-btn {
  background: #e5f3ed;
  color: #087a55;
}

.delete-btn {
  background: #fdeaea;
  color: #c0392b;
}
</style>
