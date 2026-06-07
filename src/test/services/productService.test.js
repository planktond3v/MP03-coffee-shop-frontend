import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/services/http', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}))

import http from '@/services/http'
import { productService, categoryService } from '@/services/productService'

describe('productService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('lists products', async () => {
    http.get.mockResolvedValue({ data: { data: { content: [{ id: 1 }] } } })
    const result = await productService.list({ size: 10 })
    expect(http.get).toHaveBeenCalledWith('/products', { params: { size: 10 } })
    expect(result.content).toHaveLength(1)
  })

  it('gets a product', async () => {
    http.get.mockResolvedValue({ data: { data: { id: 5, name: 'Latte' } } })
    const result = await productService.get(5)
    expect(http.get).toHaveBeenCalledWith('/products/5')
    expect(result.name).toBe('Latte')
  })

  it('creates a product', async () => {
    http.post.mockResolvedValue({ data: { data: { id: 9 } } })
    const result = await productService.create({ name: 'X' })
    expect(http.post).toHaveBeenCalledWith('/products', { name: 'X' })
    expect(result.id).toBe(9)
  })

  it('removes a product', async () => {
    http.delete.mockResolvedValue({ data: { success: true } })
    await productService.remove(3)
    expect(http.delete).toHaveBeenCalledWith('/products/3')
  })

  it('lists categories', async () => {
    http.get.mockResolvedValue({ data: { data: [{ id: 1, name: 'Coffee' }] } })
    const result = await categoryService.list()
    expect(result[0].name).toBe('Coffee')
  })
})
