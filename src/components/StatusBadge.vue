<script setup>
import { statusColor } from '@/utils/format'

defineProps({
  status: { type: String, required: true },
})
</script>

<template>
  <span
    class="badge"
    :class="statusColor(status)"
  >{{ status }}</span>
</template>
