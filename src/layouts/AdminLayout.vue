<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import {
  LayoutDashboard, Package, Tags, ShoppingBag, BarChart3, LogOut, Coffee,
} from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const links = [
  { name: 'admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { name: 'admin-products', label: 'Products', icon: Package },
  { name: 'admin-categories', label: 'Categories', icon: Tags },
  { name: 'admin-orders', label: 'Orders', icon: ShoppingBag },
  { name: 'admin-reports', label: 'Reports', icon: BarChart3 },
]

function logout() {
  auth.logout()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <div class="min-h-screen flex">
    <aside class="w-64 shrink-0 glass !rounded-none border-y-0 border-l-0 hidden md:flex flex-col">
      <div class="h-16 flex items-center gap-2 px-5 border-b border-white/10">
        <Coffee class="w-6 h-6 text-cyber-cyan animate-glow" />
        <span class="font-display font-bold gradient-text">ADMIN</span>
      </div>
      <nav class="flex-1 p-3 space-y-1">
        <RouterLink
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-300 hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition"
          active-class="!text-cyber-cyan bg-cyber-cyan/10 shadow-neon"
        >
          <component
            :is="link.icon"
            class="w-5 h-5"
          />
          {{ link.label }}
        </RouterLink>
      </nav>
      <div class="p-3 border-t border-white/10">
        <button
          class="btn-danger w-full !py-2 text-sm"
          @click="logout"
        >
          <LogOut class="w-4 h-4" /> Logout
        </button>
      </div>
    </aside>

    <div class="flex-1 flex flex-col min-w-0">
      <header class="h-16 glass !rounded-none border-x-0 border-t-0 flex items-center justify-between px-6">
        <h1 class="font-display text-lg text-slate-100">
          Coffee Shop Control Center
        </h1>
        <span class="text-sm text-slate-400 mono">{{ auth.fullName }}</span>
      </header>
      <main class="flex-1 p-6 overflow-auto">
        <RouterView />
      </main>
    </div>
  </div>
</template>
