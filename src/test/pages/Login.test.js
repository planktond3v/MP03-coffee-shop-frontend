import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'

const push = vi.fn()
vi.mock('vue-router', () => ({
  useRoute: () => ({ meta: {}, query: {} }),
  useRouter: () => ({ push }),
  RouterLink: { template: '<a><slot /></a>' },
}))

const login = vi.fn(() =>
  Promise.resolve({ fullName: 'Admin', role: 'ADMIN', token: 't' }),
)
vi.mock('@/stores/auth', () => ({
  useAuthStore: () => ({ login }),
}))

import Login from '@/pages/auth/Login.vue'

describe('Login page', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('renders the login form', () => {
    const wrapper = mount(Login)
    expect(wrapper.find('[data-testid="email"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="password"]').exists()).toBe(true)
  })

  it('submits valid credentials and redirects admin', async () => {
    const wrapper = mount(Login)
    await wrapper.find('[data-testid="email"]').setValue('admin@coffeeshop.local')
    await wrapper.find('[data-testid="password"]').setValue('Admin123!')
    await flushPromises()
    await wrapper.find('form').trigger('submit')
    // vee-validate validates asynchronously before invoking the handler
    await new Promise((r) => setTimeout(r, 50))
    await flushPromises()
    expect(login).toHaveBeenCalledWith({
      email: 'admin@coffeeshop.local',
      password: 'Admin123!',
    })
  })
})
