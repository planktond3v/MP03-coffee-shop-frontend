<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Minus, Plus, ShoppingCart } from 'lucide-vue-next'
import { productService } from '@/services/productService'
import { useCartStore } from '@/stores/cart'
import { useToast } from 'vue-toastification'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()
const toast = useToast()
const toastError = useToastError()

const product = ref(null)
const loading = ref(true)
const quantity = ref(1)

onMounted(async () => {
  try {
    product.value = await productService.get(route.params.id)
  } catch (e) {
    toastError(e, 'Product not found')
    router.push({ name: 'home' })
  } finally {
    loading.value = false
  }
})

function addToCart() {
  cart.add(product.value, quantity.value)
  toast.success(`${quantity.value} × ${product.value.name} added`)
}
</script>

<template>
  <div>
    <button
      class="btn-ghost mb-6 text-sm"
      @click="router.back()"
    >
      <ArrowLeft class="w-4 h-4" /> Back
    </button>

    <div
      v-if="loading"
      class="glass h-96 shimmer animate-shimmer"
    />

    <div
      v-else-if="product"
      class="grid md:grid-cols-2 gap-8"
    >
      <div class="glass overflow-hidden neon-border">
        <img
          :src="product.imageUrl"
          :alt="product.name"
          class="w-full h-full object-cover aspect-square"
        >
      </div>
      <div class="space-y-5">
        <div>
          <span class="badge bg-cyber-purple/20 text-cyber-purple mb-2">{{ product.categoryName }}</span>
          <h1 class="font-display text-3xl text-slate-100">
            {{ product.name }}
          </h1>
        </div>
        <p class="text-slate-400 leading-relaxed">
          {{ product.description }}
        </p>
        <p class="mono text-3xl text-cyber-cyan font-bold">
          {{ formatCurrency(product.price) }}
        </p>

        <div class="flex items-center gap-2 text-sm">
          <span class="text-slate-400">Availability:</span>
          <span
            class="mono"
            :class="product.stock > 0 ? 'text-green-400' : 'text-red-400'"
          >
            {{ product.stock > 0 ? `${product.stock} in stock` : 'Sold out' }}
          </span>
        </div>

        <div class="flex items-center gap-4">
          <div class="flex items-center glass !rounded-xl">
            <button
              class="px-3 py-2 hover:text-cyber-cyan"
              @click="quantity = Math.max(1, quantity - 1)"
            >
              <Minus class="w-4 h-4" />
            </button>
            <span class="mono w-10 text-center">{{ quantity }}</span>
            <button
              class="px-3 py-2 hover:text-cyber-cyan"
              @click="quantity = Math.min(product.stock, quantity + 1)"
            >
              <Plus class="w-4 h-4" />
            </button>
          </div>
          <button
            class="btn-primary flex-1"
            :disabled="product.stock === 0"
            @click="addToCart"
          >
            <ShoppingCart class="w-5 h-5" /> Add to cart
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
