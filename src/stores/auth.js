import { defineStore } from 'pinia'
import { authService } from '@/services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user') || 'null'),
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'ADMIN',
    fullName: (state) => state.user?.fullName || 'Guest',
  },
  actions: {
    async login(credentials) {
      const data = await authService.login(credentials)
      this.setSession(data)
      return data
    },
    async register(payload) {
      const data = await authService.register(payload)
      this.setSession(data)
      return data
    },
    setSession(data) {
      this.token = data.token
      this.user = {
        userId: data.userId,
        fullName: data.fullName,
        email: data.email,
        role: data.role,
      }
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(this.user))
    },
    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  },
})
