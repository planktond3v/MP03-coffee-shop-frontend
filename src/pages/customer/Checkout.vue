<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import { orderService } from '@/services/orderService'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'

const router = useRouter()
const cart = useCartStore()
const { items, total, isEmpty } = storeToRefs(cart)
const toastError = useToastError()
const submitting = ref(false)

async function placeOrder() {
  submitting.value = true
  try {
    const order = await orderService.create({
      items: items.value.map((i) => ({ productId: i.id, quantity: i.quantity })),
    })
    cart.clear()
    router.push({ name: 'payment', params: { orderNumber: order.orderNumber } })
  } catch (e) {
    toastError(e, 'Failed to place order')
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <h1 class="font-display text-2xl gradient-text mb-6">
      Checkout
    </h1>

    <EmptyState
      v-if="isEmpty"
      title="Nothing to check out"
    >
      <button
        class="btn-primary mt-4"
        @click="router.push({ name: 'home' })"
      >
        Browse menu
      </button>
    </EmptyState>

    <div
      v-else
      class="glass p-6 space-y-4"
    >
      <h2 class="font-display text-lg text-slate-200">
        Order Summary
      </h2>
      <div class="divide-y divide-white/5">
        <div
          v-for="item in items"
          :key="item.id"
          class="flex justify-between py-2 text-sm"
        >
          <span class="text-slate-300">{{ item.name }} <span class="mono text-slate-500">×{{ item.quantity }}</span></span>
          <span class="mono text-slate-200">{{ formatCurrency(item.price * item.quantity) }}</span>
        </div>
      </div>
      <div class="flex justify-between border-t border-white/10 pt-4">
        <span class="text-slate-400">Total</span>
        <span class="mono text-xl text-cyber-cyan font-bold">{{ formatCurrency(total) }}</span>
      </div>
      <div class="glass !bg-cyber-cyan/5 p-3 text-sm text-slate-300">
        Payment method: <span class="text-cyber-cyan font-semibold">QRIS</span>
      </div>
      <button
        class="btn-primary w-full"
        :disabled="submitting"
        data-testid="place-order"
        @click="placeOrder"
      >
        {{ submitting ? 'Processing...' : 'Place order & pay' }}
      </button>
    </div>
  </div>
</template>
