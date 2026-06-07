<script setup>
import { computed } from 'vue'

const stars = computed(() =>
  Array.from({ length: 80 }, () => ({
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 2 + 1}px`,
    delay: `${Math.random() * 3}s`,
    duration: `${Math.random() * 2 + 1.5}s`,
  })),
)
</script>

<template>
  <div class="fixed inset-0 z-0 overflow-hidden bg-bg">
    <div class="absolute inset-0 cyber-grid opacity-40" />
    <div
      class="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-cyber-purple/20 blur-3xl animate-float"
    />
    <div
      class="absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-cyber-cyan/10 blur-3xl animate-float"
      style="animation-delay: 1.5s"
    />
    <span
      v-for="(s, i) in stars"
      :key="i"
      class="absolute rounded-full bg-white animate-blink"
      :style="{
        top: s.top,
        left: s.left,
        width: s.size,
        height: s.size,
        animationDelay: s.delay,
        animationDuration: s.duration,
      }"
    />
  </div>
</template>
