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
  <div class="max-w-3xl mx-auto">
    <h1 class="font-display text-2xl gradient-text mb-6">
      Order History
    </h1>

    <div
      v-if="loading"
      class="space-y-3"
    >
      <div
        v-for="n in 3"
        :key="n"
        class="glass h-24 shimmer animate-shimmer"
      />
    </div>

    <EmptyState
      v-else-if="!orders.length"
      title="No orders yet"
      subtitle="Your past orders will show up here."
    />

    <div
      v-else
      class="space-y-4"
    >
      <div
        v-for="order in orders"
        :key="order.id"
        class="glass p-5"
        data-testid="order-row"
      >
        <div class="flex items-center justify-between mb-3">
          <div>
            <p class="mono text-cyber-cyan">
              {{ order.orderNumber }}
            </p>
            <p class="text-xs text-slate-500">
              {{ formatDate(order.createdAt) }}
            </p>
          </div>
          <div class="flex items-center gap-2">
            <StatusBadge :status="order.paymentStatus" />
            <StatusBadge :status="order.status" />
          </div>
        </div>
        <div class="text-sm text-slate-400 space-y-1 mb-3">
          <div
            v-for="item in order.items"
            :key="item.id"
            class="flex justify-between"
          >
            <span>{{ item.productName }} <span class="mono">×{{ item.quantity }}</span></span>
            <span class="mono">{{ formatCurrency(item.subtotal) }}</span>
          </div>
        </div>
        <div class="flex justify-between border-t border-white/10 pt-3">
          <span class="text-slate-400 text-sm">Total</span>
          <span class="mono text-cyber-cyan font-semibold">{{ formatCurrency(order.totalAmount) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
