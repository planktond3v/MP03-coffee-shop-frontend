<script setup>
import { onMounted, ref } from 'vue'
import { reportService } from '@/services/orderService'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency } from '@/utils/format'

const report = ref(null)
const loading = ref(true)
const toastError = useToastError()

onMounted(async () => {
  try {
    report.value = await reportService.sales()
  } catch (e) {
    toastError(e, 'Failed to load report')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="font-display text-2xl gradient-text mb-6">
      Sales Report
    </h1>

    <div
      v-if="loading"
      class="glass h-64 shimmer animate-shimmer"
    />

    <template v-else-if="report">
      <div class="grid sm:grid-cols-3 gap-4 mb-8">
        <div class="glass p-6 text-center">
          <p class="text-xs text-slate-400 uppercase">
            Total Revenue
          </p>
          <p class="mono text-2xl text-cyber-cyan font-bold mt-1">
            {{ formatCurrency(report.totalRevenue) }}
          </p>
        </div>
        <div class="glass p-6 text-center">
          <p class="text-xs text-slate-400 uppercase">
            Total Orders
          </p>
          <p class="mono text-2xl text-cyber-purple font-bold mt-1">
            {{ report.totalOrders }}
          </p>
        </div>
        <div class="glass p-6 text-center">
          <p class="text-xs text-slate-400 uppercase">
            Items Sold
          </p>
          <p class="mono text-2xl text-cyber-pink font-bold mt-1">
            {{ report.totalProductsSold }}
          </p>
        </div>
      </div>

      <div class="glass p-6">
        <h2 class="font-display text-lg text-slate-200 mb-4">
          Best Sellers
        </h2>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-slate-400 border-b border-white/10">
              <th class="py-2">
                Product
              </th>
              <th class="py-2">
                Qty Sold
              </th>
              <th class="py-2 text-right">
                Revenue
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="p in report.topProducts"
              :key="p.name"
              class="border-b border-white/5"
            >
              <td class="py-2 text-slate-300">
                {{ p.name }}
              </td>
              <td class="py-2 mono text-slate-400">
                {{ p.quantitySold }}
              </td>
              <td class="py-2 mono text-cyber-cyan text-right">
                {{ formatCurrency(p.revenue) }}
              </td>
            </tr>
            <tr v-if="!report.topProducts.length">
              <td
                colspan="3"
                class="py-4 text-center text-slate-500"
              >
                No sales data
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>
