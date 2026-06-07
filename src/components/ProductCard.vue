<script setup>
import { ShoppingCart } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { useToast } from 'vue-toastification'
import { formatCurrency } from '@/utils/format'

const props = defineProps({
  product: { type: Object, required: true },
})

const router = useRouter()
const cart = useCartStore()
const toast = useToast()

function addToCart() {
  cart.add(props.product)
  toast.success(`${props.product.name} added to cart`)
}

function goDetail() {
  router.push({ name: 'product-detail', params: { id: props.product.id } })
}
</script>

<template>
  <div
    class="glass card-hover overflow-hidden group"
    data-testid="product-card"
  >
    <div
      class="relative h-44 overflow-hidden cursor-pointer"
      @click="goDetail"
    >
      <img
        :src="product.imageUrl"
        :alt="product.name"
        class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      >
      <span
        v-if="product.stock <= 10"
        class="badge absolute top-2 right-2 bg-cyber-pink/20 text-cyber-pink"
      >
        Low stock
      </span>
    </div>
    <div class="p-4 space-y-2">
      <div class="flex items-start justify-between gap-2">
        <h3
          class="font-display text-base text-slate-100 cursor-pointer hover:text-cyber-cyan"
          @click="goDetail"
        >
          {{ product.name }}
        </h3>
        <span class="badge bg-cyber-purple/20 text-cyber-purple shrink-0">{{ product.categoryName }}</span>
      </div>
      <p class="text-xs text-slate-400 line-clamp-2 min-h-[2rem]">
        {{ product.description }}
      </p>
      <div class="flex items-center justify-between pt-2">
        <span class="mono text-cyber-cyan font-semibold">{{ formatCurrency(product.price) }}</span>
        <button
          class="btn-primary !px-3 !py-1.5 text-sm"
          data-testid="add-to-cart"
          @click="addToCart"
        >
          <ShoppingCart class="w-4 h-4" />
          Add
        </button>
      </div>
    </div>
  </div>
</template>
