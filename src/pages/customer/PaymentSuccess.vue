<script setup>
import { useRoute, useRouter } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()
const orderNumber = route.params.orderNumber
</script>

<template>
  <div class="max-w-md mx-auto text-center py-10">
    <div class="glass neon-border p-10 space-y-5">
      <CheckCircle2 class="w-20 h-20 text-green-400 mx-auto animate-glow rounded-full" />
      <h1 class="font-display text-2xl gradient-text">
        Payment Successful
      </h1>
      <p class="text-slate-400">
        Your order <span class="mono text-cyber-cyan">{{ orderNumber }}</span> is confirmed and being brewed.
      </p>
      <div class="flex gap-3 justify-center pt-2">
        <button
          class="btn-ghost"
          @click="router.push({ name: 'order-history' })"
        >
          View orders
        </button>
        <button
          class="btn-primary"
          @click="router.push({ name: 'home' })"
        >
          Order more
        </button>
      </div>
    </div>
  </div>
</template>
