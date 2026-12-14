
<script setup>
import { ref } from 'vue'

const props = defineProps({
  expense: {
    type: Object,
    default: null
  },
  currency: { type: String, default: 'USD' }
})

const emit = defineEmits(['close', 'save'])

const currencySymbols = { USD: '$', INR: '₹', EUR: '€', GBP: '£', CAD: 'CA$' }


const form = ref({
  title: props.expense?.title || '',
  category: props.expense?.category || 'Food',
  amount: props.expense?.amount ?? '',
  paymentMethod: props.expense?.paymentMethod || 'Debit Card',
  date: props.expense?.date
    ? new Date(props.expense.date).toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10),
  isRecurring: props.expense?.isRecurring ?? false
})

function submitExpense() {
  if (
    !form.value.title.trim() ||
    Number(form.value.amount) <= 0
  ) {
    return
  }

  emit('save', {
    ...form.value,
    title: form.value.title.trim(),
    amount: Number(form.value.amount)
  })
}
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <div class="expense-modal">
      <div class="modal-header">
        <h2>{{ props.expense ? 'Edit Expense' : 'Add New Expense' }}</h2>
        <button class="close-button" @click="emit('close')">
          ×
        </button>
      </div>

      <form @submit.prevent="submitExpense">
        <label>Expense Name</label>
        <input
          v-model="form.title"
          placeholder="e.g. Grocery Shopping"
          required
        />

        <label>Category</label>
        <select v-model="form.category">
          <option>Food</option>
          <option>Transportation</option>
          <option>Education</option>
          <option>Entertainment</option>
          <option>Utilities</option>
          <option>Shopping</option>
          <option>Healthcare</option>
          <option>Other</option>
        </select>

        <label>Amount ({{ currencySymbols[props.currency] || props.currency }})</label>
        <input
          v-model="form.amount"
          type="number"
          min="0.01"
          step="0.01"
          placeholder="0.00"
          required
        />

        <label>Payment Method</label>
        <select v-model="form.paymentMethod">
          <option>Debit Card</option>
          <option>Credit Card</option>
          <option>Cash</option>
          <option>Bank Transfer</option>
        </select>

        <label>Date</label>
        <input v-model="form.date" type="date" required />

        <label class="recurring-label">
          <input v-model="form.isRecurring" type="checkbox" />
          Recurring expense
        </label>

        <div class="modal-actions">
          <button
            type="button"
            class="cancel-button"
            @click="emit('close')"
          >
            Cancel
          </button>

          <button type="submit" class="save-button">
            Save Expense
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: grid;
  place-items: center;
  padding: 20px;
  z-index: 100;
}

.expense-modal {
  background: white;
  width: 100%;
  max-width: 480px;
  padding: 28px;
  border-radius: 14px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
}

.close-button {
  border: none;
  background: none;
  font-size: 26px;
  cursor: pointer;
}

.expense-modal form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.expense-modal label {
  font-size: 13px;
  font-weight: 600;
  margin-top: 8px;
}

.expense-modal input:not([type="checkbox"]),
.expense-modal select {
  padding: 12px;
  border: 1px solid #dce5e1;
  border-radius: 8px;
  font: inherit;
  width: 100%;
}

.recurring-label {
  display: flex;
  align-items: center;
  gap: 9px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.cancel-button,
.save-button {
  padding: 12px 18px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
}

.cancel-button {
  background: #edf1ef;
}

.save-button {
  background: #15966e;
  color: white;
}

@media (max-width: 500px) {
  .expense-modal {
    padding: 20px;
    max-width: 100%;
    max-height: 85vh;
    overflow-y: auto;
  }

  .modal-header h2 {
    font-size: 21px;
  }

  .modal-actions {
    flex-wrap: wrap;
  }

  .cancel-button,
  .save-button {
    flex: 1;
  }
}

</style>
