<script setup>
import { onMounted, ref, watch } from 'vue'
import { Search } from 'lucide-vue-next'
import { productService, categoryService } from '@/services/productService'
import { useToastError } from '@/composables/useToastError'
import ProductCard from '@/components/ProductCard.vue'
import LoadingGrid from '@/components/LoadingGrid.vue'
import EmptyState from '@/components/EmptyState.vue'

const products = ref([])
const categories = ref([])
const loading = ref(true)
const search = ref('')
const activeCategory = ref(null)
const toastError = useToastError()
let debounce

async function fetchProducts() {
  loading.value = true
  try {
    const page = await productService.list({
      search: search.value || undefined,
      categoryId: activeCategory.value || undefined,
      size: 50,
    })
    products.value = page.content
  } catch (e) {
    toastError(e, 'Failed to load menu')
  } finally {
    loading.value = false
  }
}

async function fetchCategories() {
  try {
    categories.value = await categoryService.list()
  } catch (e) {
    toastError(e)
  }
}

function selectCategory(id) {
  activeCategory.value = activeCategory.value === id ? null : id
  fetchProducts()
}

watch(search, () => {
  clearTimeout(debounce)
  debounce = setTimeout(fetchProducts, 350)
})

onMounted(() => {
  fetchCategories()
  fetchProducts()
})
</script>

<template>
  <section>
    <div class="text-center mb-10">
      <h1 class="font-display text-4xl md:text-5xl font-black gradient-text mb-3">
        BREW THE FUTURE
      </h1>
      <p class="text-slate-400 max-w-xl mx-auto">
        Neon-charged coffee, crafted in the heart of Night City. Order ahead, pay with QRIS, sip the future.
      </p>
    </div>

    <div class="relative max-w-xl mx-auto mb-6">
      <Search class="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
      <input
        v-model="search"
        type="text"
        placeholder="Search menu..."
        class="input pl-12"
        data-testid="search-input"
      >
    </div>

    <div class="flex flex-wrap justify-center gap-2 mb-8">
      <button
        class="badge px-4 py-1.5 border transition"
        :class="!activeCategory ? 'border-cyber-cyan text-cyber-cyan shadow-neon' : 'border-white/10 text-slate-400'"
        @click="selectCategory(null)"
      >
        All
      </button>
      <button
        v-for="c in categories"
        :key="c.id"
        class="badge px-4 py-1.5 border transition"
        :class="activeCategory === c.id ? 'border-cyber-cyan text-cyber-cyan shadow-neon' : 'border-white/10 text-slate-400'"
        @click="selectCategory(c.id)"
      >
        {{ c.name }}
      </button>
    </div>

    <LoadingGrid v-if="loading" />
    <EmptyState
      v-else-if="!products.length"
      title="No products found"
      subtitle="Try a different search or category."
    />
    <div
      v-else
      class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
    >
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
      />
    </div>
  </section>
</template>
