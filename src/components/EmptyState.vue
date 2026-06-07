<script setup>
import { Inbox } from 'lucide-vue-next'

defineProps({
  title: { type: String, default: 'Nothing here yet' },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="glass flex flex-col items-center justify-center py-16 text-center px-6">
    <Inbox class="w-12 h-12 text-cyber-cyan/60 mb-4 animate-float" />
    <h3 class="font-display text-lg text-slate-200">
      {{ title }}
    </h3>
    <p
      v-if="subtitle"
      class="text-sm text-slate-400 mt-1"
    >
      {{ subtitle }}
    </p>
    <slot />
  </div>
</template>
