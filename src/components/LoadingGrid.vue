<script setup>
defineProps({
  count: { type: Number, default: 8 },
})
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
    <div
      v-for="n in count"
      :key="n"
      class="glass overflow-hidden"
    >
      <div class="h-44 shimmer animate-shimmer" />
      <div class="p-4 space-y-3">
        <div class="h-4 w-2/3 shimmer animate-shimmer rounded" />
        <div class="h-3 w-full shimmer animate-shimmer rounded" />
        <div class="h-5 w-1/3 shimmer animate-shimmer rounded" />
      </div>
    </div>
  </div>
</template>
