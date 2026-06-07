<script setup>
import { onMounted, ref } from 'vue'
import { orderService } from '@/services/orderService'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency, formatDate } from '@/utils/format'
import StatusBadge from '@/components/StatusBadge.vue'
import EmptyState from '@/components/EmptyState.vue'

const orders = ref([])
const loading = ref(true)
const toastError = useToastError()

onMounted(async () => {
  try {
    orders.value = await orderService.list()
  } catch (e) {
    toastError(e, 'Failed to load orders')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="font-display text-2xl gradient-text mb-6">
      Orders
    </h1>

    <div
      v-if="loading"
      class="glass h-64 shimmer animate-shimmer"
    />
    <EmptyState
      v-else-if="!orders.length"
      title="No orders yet"
    />

    <div
      v-else
      class="glass overflow-x-auto"
    >
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 border-b border-white/10">
            <th class="px-4 py-3">
              Order #
            </th>
            <th class="px-4 py-3">
              Customer
            </th>
            <th class="px-4 py-3">
              Date
            </th>
            <th class="px-4 py-3">
              Total
            </th>
            <th class="px-4 py-3">
              Payment
            </th>
            <th class="px-4 py-3">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="o in orders"
            :key="o.id"
            class="border-b border-white/5 hover:bg-white/5"
          >
            <td class="px-4 py-3 mono text-cyber-cyan">
              {{ o.orderNumber }}
            </td>
            <td class="px-4 py-3 text-slate-300">
              {{ o.customerName }}
            </td>
            <td class="px-4 py-3 text-slate-500 mono text-xs">
              {{ formatDate(o.createdAt) }}
            </td>
            <td class="px-4 py-3 mono text-slate-200">
              {{ formatCurrency(o.totalAmount) }}
            </td>
            <td class="px-4 py-3">
              <StatusBadge :status="o.paymentStatus" />
            </td>
            <td class="px-4 py-3">
              <StatusBadge :status="o.status" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
