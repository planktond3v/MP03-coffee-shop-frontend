import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'

vi.mock('@/services/authService', () => ({
  authService: {
    login: vi.fn(() =>
      Promise.resolve({ token: 'tok', userId: 1, fullName: 'Admin', email: 'a@x.com', role: 'ADMIN' }),
    ),
    register: vi.fn(() =>
      Promise.resolve({ token: 'tok2', userId: 2, fullName: 'Cust', email: 'c@x.com', role: 'CUSTOMER' }),
    ),
  },
}))

import { useAuthStore } from '@/stores/auth'

describe('auth store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('logs in and persists session', async () => {
    const auth = useAuthStore()
    await auth.login({ email: 'a@x.com', password: 'x' })
    expect(auth.isAuthenticated).toBe(true)
    expect(auth.isAdmin).toBe(true)
    expect(localStorage.getItem('token')).toBe('tok')
  })

  it('registers a customer', async () => {
    const auth = useAuthStore()
    await auth.register({ fullName: 'Cust', email: 'c@x.com', password: 'password' })
    expect(auth.isAuthenticated).toBe(true)
    expect(auth.isAdmin).toBe(false)
  })

  it('logs out and clears session', async () => {
    const auth = useAuthStore()
    await auth.login({ email: 'a@x.com', password: 'x' })
    auth.logout()
    expect(auth.isAuthenticated).toBe(false)
    expect(localStorage.getItem('token')).toBeNull()
  })
})
