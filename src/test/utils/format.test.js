import { describe, it, expect } from 'vitest'
import { formatCurrency, formatDate, statusColor } from '@/utils/format'

describe('format utils', () => {
  it('formats currency as IDR', () => {
    const result = formatCurrency(33000)
    expect(result).toContain('33')
    expect(result).toMatch(/Rp/)
  })

  it('handles null currency as zero', () => {
    expect(formatCurrency(null)).toMatch(/Rp/)
  })

  it('formats date', () => {
    expect(formatDate('2026-01-01T10:00:00')).toContain('2026')
  })

  it('returns dash for empty date', () => {
    expect(formatDate(null)).toBe('-')
  })

  it('maps status to color classes', () => {
    expect(statusColor('PAID')).toContain('cyber-cyan')
    expect(statusColor('UNKNOWN')).toContain('slate')
  })
})
