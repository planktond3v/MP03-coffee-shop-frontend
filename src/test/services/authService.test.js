import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/services/http', () => ({
  default: { post: vi.fn() },
}))

import http from '@/services/http'
import { authService } from '@/services/authService'

describe('authService', () => {
  beforeEach(() => vi.clearAllMocks())

  it('logs in', async () => {
    http.post.mockResolvedValue({ data: { data: { token: 't' } } })
    const result = await authService.login({ email: 'a@x.com', password: 'x' })
    expect(http.post).toHaveBeenCalledWith('/auth/login', { email: 'a@x.com', password: 'x' })
    expect(result.token).toBe('t')
  })

  it('registers', async () => {
    http.post.mockResolvedValue({ data: { data: { token: 't2' } } })
    const result = await authService.register({ email: 'b@x.com' })
    expect(http.post).toHaveBeenCalledWith('/auth/register', { email: 'b@x.com' })
    expect(result.token).toBe('t2')
  })
})
