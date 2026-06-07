<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { Coffee, ShoppingCart, User, LogOut, ClipboardList } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const { count } = storeToRefs(cart)

function logout() {
  auth.logout()
  router.push({ name: 'home' })
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-40 glass !rounded-none border-x-0 border-t-0">
      <nav class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <RouterLink
          :to="{ name: 'home' }"
          class="flex items-center gap-2"
        >
          <Coffee class="w-7 h-7 text-cyber-cyan animate-glow rounded-full p-0.5" />
          <span class="font-display font-bold text-lg gradient-text">CYBER COFFEE</span>
        </RouterLink>

        <div class="flex items-center gap-2 sm:gap-4">
          <RouterLink
            :to="{ name: 'home' }"
            class="btn-ghost !px-3 !py-1.5 text-sm hidden sm:inline-flex"
          >
            Menu
          </RouterLink>
          <RouterLink
            v-if="auth.isAuthenticated"
            :to="{ name: 'order-history' }"
            class="btn-ghost !px-3 !py-1.5 text-sm"
          >
            <ClipboardList class="w-4 h-4" /> <span class="hidden sm:inline">Orders</span>
          </RouterLink>
          <RouterLink
            :to="{ name: 'cart' }"
            class="relative btn-ghost !px-3 !py-1.5"
          >
            <ShoppingCart class="w-5 h-5" />
            <span
              v-if="count > 0"
              class="absolute -top-1.5 -right-1.5 badge bg-cyber-pink text-bg !px-1.5 min-w-[1.25rem] justify-center"
            >
              {{ count }}
            </span>
          </RouterLink>
          <template v-if="auth.isAuthenticated">
            <span class="hidden md:flex items-center gap-1.5 text-sm text-slate-300">
              <User class="w-4 h-4 text-cyber-cyan" /> {{ auth.fullName }}
            </span>
            <button
              class="btn-danger !px-3 !py-1.5 text-sm"
              @click="logout"
            >
              <LogOut class="w-4 h-4" />
            </button>
          </template>
          <RouterLink
            v-else
            :to="{ name: 'login' }"
            class="btn-primary !px-3 !py-1.5 text-sm"
          >
            Login
          </RouterLink>
        </div>
      </nav>
    </header>

    <main class="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
      <RouterView />
    </main>

    <footer class="glass !rounded-none border-x-0 border-b-0 py-6 text-center text-xs text-slate-500">
      <p class="mono">
        // CYBER COFFEE SYSTEM v1.0 — brewed with neon &amp; caffeine
      </p>
    </footer>
  </div>
</template>
