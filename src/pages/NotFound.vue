<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center text-center px-4">
    <div class="glass neon-border p-12 max-w-md">
      <h1 class="font-display text-7xl font-black gradient-text mb-2">
        404
      </h1>
      <p class="text-slate-400 mb-6 mono">
        // signal lost in the neon void
      </p>
      <button
        class="btn-primary"
        @click="router.push({ name: 'home' })"
      >
        Back to base
      </button>
    </div>
  </div>
</template>
