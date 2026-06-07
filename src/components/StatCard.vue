<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: [Object, Function], default: null },
  accent: { type: String, default: 'cyan' },
})

const accentMap = {
  cyan: 'text-cyber-cyan',
  purple: 'text-cyber-purple',
  pink: 'text-cyber-pink',
  gold: 'text-coffee-gold',
}
</script>

<template>
  <div class="glass card-hover p-5">
    <div class="flex items-center justify-between mb-2">
      <span class="text-xs text-slate-400 uppercase tracking-wider">{{ label }}</span>
      <component
        :is="icon"
        v-if="icon"
        class="w-5 h-5"
        :class="accentMap[accent]"
      />
    </div>
    <p
      class="mono text-2xl font-bold"
      :class="accentMap[accent]"
    >
      {{ value }}
    </p>
  </div>
</template>
