<script setup>
import { onMounted, ref } from 'vue'
import { DollarSign, ShoppingBag, Package, Users, AlertTriangle } from 'lucide-vue-next'
import { reportService } from '@/services/orderService'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency } from '@/utils/format'
import StatCard from '@/components/StatCard.vue'

const report = ref(null)
const loading = ref(true)
const toastError = useToastError()

onMounted(async () => {
  try {
    report.value = await reportService.sales()
  } catch (e) {
    toastError(e, 'Failed to load dashboard')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <h1 class="font-display text-2xl gradient-text mb-6">
      Dashboard
    </h1>

    <div
      v-if="loading"
      class="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <div
        v-for="n in 4"
        :key="n"
        class="glass h-24 shimmer animate-shimmer"
      />
    </div>

    <template v-else-if="report">
      <div class="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <StatCard
          label="Revenue"
          :value="formatCurrency(report.totalRevenue)"
          :icon="DollarSign"
          accent="cyan"
        />
        <StatCard
          label="Orders"
          :value="report.totalOrders"
          :icon="ShoppingBag"
          accent="purple"
        />
        <StatCard
          label="Items Sold"
          :value="report.totalProductsSold"
          :icon="Package"
          accent="pink"
        />
        <StatCard
          label="Customers"
          :value="report.totalCustomers"
          :icon="Users"
          accent="gold"
        />
        <StatCard
          label="Low Stock"
          :value="report.lowStockProducts"
          :icon="AlertTriangle"
          accent="pink"
        />
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        <div class="glass p-6">
          <h2 class="font-display text-lg text-slate-200 mb-4">
            Top Products
          </h2>
          <div
            v-if="!report.topProducts.length"
            class="text-slate-500 text-sm"
          >
            No sales yet.
          </div>
          <div
            v-for="(p, i) in report.topProducts"
            :key="p.name"
            class="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
          >
            <span class="text-slate-300 text-sm"><span class="mono text-cyber-cyan mr-2">#{{ i + 1 }}</span>{{ p.name }}</span>
            <span class="mono text-slate-400 text-sm">{{ p.quantitySold }} sold · {{ formatCurrency(p.revenue) }}</span>
          </div>
        </div>

        <div class="glass p-6">
          <h2 class="font-display text-lg text-slate-200 mb-4">
            Daily Revenue
          </h2>
          <div
            v-if="!report.dailyRevenue.length"
            class="text-slate-500 text-sm"
          >
            No revenue yet.
          </div>
          <div
            v-for="d in report.dailyRevenue"
            :key="d.date"
            class="flex items-center gap-3 py-1.5"
          >
            <span class="mono text-xs text-slate-500 w-24">{{ d.date }}</span>
            <div class="flex-1 h-2 bg-black/40 rounded-full overflow-hidden">
              <div
                class="h-full bg-gradient-to-r from-cyber-cyan to-cyber-purple"
                style="width: 100%"
              />
            </div>
            <span class="mono text-xs text-cyber-cyan w-24 text-right">{{ formatCurrency(d.revenue) }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
