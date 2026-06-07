<script setup>
import { onMounted, ref } from 'vue'
import { categoryService } from '@/services/productService'
import { useToastError } from '@/composables/useToastError'
import EmptyState from '@/components/EmptyState.vue'

const categories = ref([])
const loading = ref(true)
const toastError = useToastError()

onMounted(async () => {
  try {
    categories.value = await categoryService.list()
  } catch (e) {
    toastError(e, 'Failed to load categories')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="font-display text-2xl gradient-text mb-6">
      Categories
    </h1>

    <div
      v-if="loading"
      class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <div
        v-for="n in 5"
        :key="n"
        class="glass h-24 shimmer animate-shimmer"
      />
    </div>

    <EmptyState
      v-else-if="!categories.length"
      title="No categories"
    />

    <div
      v-else
      class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <div
        v-for="c in categories"
        :key="c.id"
        class="glass card-hover p-5"
      >
        <div class="flex items-center justify-between mb-1">
          <h3 class="font-display text-slate-100">
            {{ c.name }}
          </h3>
          <span class="mono text-xs text-slate-500">#{{ c.id }}</span>
        </div>
        <p class="text-sm text-slate-400">
          {{ c.description }}
        </p>
      </div>
    </div>
  </div>
</template>
