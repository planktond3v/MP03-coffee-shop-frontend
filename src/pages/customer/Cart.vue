<script setup>
import { useRouter } from 'vue-router'
import { Trash2, Minus, Plus } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'
import { formatCurrency } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'

const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const { items, total, isEmpty } = storeToRefs(cart)

function checkout() {
  if (!auth.isAuthenticated) {
    router.push({ name: 'login', query: { redirect: '/checkout' } })
    return
  }
  router.push({ name: 'checkout' })
}
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <h1 class="font-display text-2xl gradient-text mb-6">
      Your Cart
    </h1>

    <EmptyState
      v-if="isEmpty"
      title="Your cart is empty"
      subtitle="Add some neon brews to get started."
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
      class="space-y-4"
    >
      <div
        v-for="item in items"
        :key="item.id"
        class="glass p-4 flex items-center gap-4"
        data-testid="cart-item"
      >
        <img
          :src="item.imageUrl"
          :alt="item.name"
          class="w-16 h-16 rounded-xl object-cover"
        >
        <div class="flex-1 min-w-0">
          <h3 class="font-display text-slate-100 truncate">
            {{ item.name }}
          </h3>
          <p class="mono text-cyber-cyan text-sm">
            {{ formatCurrency(item.price) }}
          </p>
        </div>
        <div class="flex items-center glass !rounded-xl">
          <button
            class="px-2.5 py-1.5 hover:text-cyber-cyan"
            @click="cart.updateQuantity(item.id, item.quantity - 1)"
          >
            <Minus class="w-4 h-4" />
          </button>
          <span class="mono w-8 text-center">{{ item.quantity }}</span>
          <button
            class="px-2.5 py-1.5 hover:text-cyber-cyan"
            @click="cart.updateQuantity(item.id, item.quantity + 1)"
          >
            <Plus class="w-4 h-4" />
          </button>
        </div>
        <span class="mono w-24 text-right text-slate-200">{{ formatCurrency(item.price * item.quantity) }}</span>
        <button
          class="text-slate-500 hover:text-cyber-pink"
          @click="cart.remove(item.id)"
        >
          <Trash2 class="w-5 h-5" />
        </button>
      </div>

      <div class="glass p-5 flex items-center justify-between">
        <div>
          <p class="text-sm text-slate-400">
            Total
          </p>
          <p class="mono text-2xl text-cyber-cyan font-bold">
            {{ formatCurrency(total) }}
          </p>
        </div>
        <div class="flex gap-3">
          <button
            class="btn-ghost"
            @click="cart.clear()"
          >
            Clear
          </button>
          <button
            class="btn-primary"
            data-testid="checkout-btn"
            @click="checkout"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
