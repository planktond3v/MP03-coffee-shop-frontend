<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ScanLine, CheckCircle2 } from 'lucide-vue-next'
import { orderService, paymentService } from '@/services/orderService'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const toastError = useToastError()

const order = ref(null)
const payment = ref(null)
const loading = ref(true)
const confirming = ref(false)

const orderNumber = route.params.orderNumber

onMounted(async () => {
  try {
    payment.value = await paymentService.qris(orderNumber)
    order.value = await orderService.list().then((list) =>
      list.find((o) => o.orderNumber === orderNumber),
    )
  } catch (e) {
    toastError(e, 'Failed to load payment')
  } finally {
    loading.value = false
  }
})

async function confirm() {
  confirming.value = true
  try {
    await paymentService.confirm(orderNumber)
    router.push({ name: 'payment-success', params: { orderNumber } })
  } catch (e) {
    toastError(e, 'Payment confirmation failed')
  } finally {
    confirming.value = false
  }
}
</script>

<template>
  <div class="max-w-md mx-auto text-center">
    <h1 class="font-display text-2xl gradient-text mb-2">
      Scan to Pay
    </h1>
    <p class="text-slate-400 text-sm mb-6 mono">
      {{ orderNumber }}
    </p>

    <div
      v-if="loading"
      class="glass h-80 shimmer animate-shimmer"
    />

    <div
      v-else
      class="glass neon-border p-8 space-y-6"
    >
      <div class="relative mx-auto w-56 h-56 bg-white rounded-2xl p-3 flex items-center justify-center">
        <!-- Simulated QRIS code -->
        <div class="grid grid-cols-10 gap-0.5 w-full h-full">
          <div
            v-for="n in 100"
            :key="n"
            :class="(n * 7 + (payment?.qrisPayload?.length || 0)) % 3 === 0 ? 'bg-black' : 'bg-white'"
          />
        </div>
        <ScanLine class="absolute inset-x-0 top-0 w-full text-cyber-cyan/70 animate-float" />
      </div>

      <div>
        <p class="text-slate-400 text-sm">
          Amount
        </p>
        <p class="mono text-2xl text-cyber-cyan font-bold">
          {{ formatCurrency(payment?.amount || order?.totalAmount || 0) }}
        </p>
      </div>

      <p class="text-xs text-slate-500">
        Open any QRIS-enabled app and scan the code above. This is a simulated payment for demo purposes.
      </p>

      <button
        class="btn-primary w-full"
        :disabled="confirming"
        data-testid="confirm-payment"
        @click="confirm"
      >
        <CheckCircle2 class="w-5 h-5" />
        {{ confirming ? 'Confirming...' : 'I have paid' }}
      </button>
    </div>
  </div>
</template>
