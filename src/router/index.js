import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/CustomerLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('@/pages/customer/Home.vue') },
      { path: 'product/:id', name: 'product-detail', component: () => import('@/pages/customer/ProductDetail.vue') },
      { path: 'cart', name: 'cart', component: () => import('@/pages/customer/Cart.vue') },
      { path: 'checkout', name: 'checkout', component: () => import('@/pages/customer/Checkout.vue'), meta: { requiresAuth: true } },
      { path: 'payment/:orderNumber', name: 'payment', component: () => import('@/pages/customer/Payment.vue'), meta: { requiresAuth: true } },
      { path: 'success/:orderNumber', name: 'payment-success', component: () => import('@/pages/customer/PaymentSuccess.vue'), meta: { requiresAuth: true } },
      { path: 'orders', name: 'order-history', component: () => import('@/pages/customer/OrderHistory.vue'), meta: { requiresAuth: true } },
      { path: 'login', name: 'login', component: () => import('@/pages/auth/Login.vue') },
      { path: 'register', name: 'register', component: () => import('@/pages/auth/Register.vue') },
    ],
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/pages/auth/Login.vue'),
    meta: { admin: true },
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', name: 'admin-dashboard', component: () => import('@/pages/admin/Dashboard.vue') },
      { path: 'products', name: 'admin-products', component: () => import('@/pages/admin/Products.vue') },
      { path: 'categories', name: 'admin-categories', component: () => import('@/pages/admin/Categories.vue') },
      { path: 'orders', name: 'admin-orders', component: () => import('@/pages/admin/Orders.vue') },
      { path: 'reports', name: 'admin-reports', component: () => import('@/pages/admin/Reports.vue') },
    ],
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFound.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return to.path.startsWith('/admin')
      ? { name: 'admin-login' }
      : { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.requiresAdmin && !auth.isAdmin) {
    return { name: 'home' }
  }

  return true
})

export default router
