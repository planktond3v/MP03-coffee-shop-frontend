import { config } from '@vue/test-utils'
import { vi } from 'vitest'

// Stub RouterLink globally so components that use it render in isolation.
config.global.stubs = {
  RouterLink: { template: '<a><slot /></a>' },
  RouterView: { template: '<div><slot /></div>' },
}

// Provide a global toast mock so components using vue-toastification don't fail.
vi.mock('vue-toastification', () => ({
  useToast: () => ({
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
    warning: vi.fn(),
  }),
}))

// jsdom localStorage is present; ensure a clean slate per file.
beforeEach(() => {
  localStorage.clear()
})
