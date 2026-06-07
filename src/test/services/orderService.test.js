import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('@/services/http', () => ({
  default: { get: vi.fn(), post: vi.fn() },
}))

import http from '@/services/http'
import { orderService, paymentService, reportService } from '@/services/orderService'

describe('orderService', () => {
  beforeEach(() => vi.clearAllMocks())

  it('creates an order', async () => {
    http.post.mockResolvedValue({ data: { data: { orderNumber: 'ORD-1' } } })
    const result = await orderService.create({ items: [] })
    expect(http.post).toHaveBeenCalledWith('/orders', { items: [] })
    expect(result.orderNumber).toBe('ORD-1')
  })

  it('lists orders', async () => {
    http.get.mockResolvedValue({ data: { data: [{ id: 1 }] } })
    const result = await orderService.list()
    expect(result).toHaveLength(1)
  })

  it('gets an order', async () => {
    http.get.mockResolvedValue({ data: { data: { id: 5 } } })
    const result = await orderService.get(5)
    expect(http.get).toHaveBeenCalledWith('/orders/5')
    expect(result.id).toBe(5)
  })
})

describe('paymentService', () => {
  beforeEach(() => vi.clearAllMocks())

  it('generates a qris payload', async () => {
    http.post.mockResolvedValue({ data: { data: { qrisPayload: 'abc' } } })
    const result = await paymentService.qris('ORD-1')
    expect(http.post).toHaveBeenCalledWith('/payments/qris', { orderNumber: 'ORD-1' })
    expect(result.qrisPayload).toBe('abc')
  })

  it('confirms a payment', async () => {
    http.post.mockResolvedValue({ data: { data: { paymentStatus: 'PAID' } } })
    const result = await paymentService.confirm('ORD-1')
    expect(http.post).toHaveBeenCalledWith('/payments/confirm', { orderNumber: 'ORD-1' })
    expect(result.paymentStatus).toBe('PAID')
  })
})

describe('reportService', () => {
  beforeEach(() => vi.clearAllMocks())

  it('fetches the sales report', async () => {
    http.get.mockResolvedValue({ data: { data: { totalRevenue: 100 } } })
    const result = await reportService.sales()
    expect(http.get).toHaveBeenCalledWith('/reports/sales')
    expect(result.totalRevenue).toBe(100)
  })
})
