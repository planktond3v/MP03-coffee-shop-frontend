import { describe, it, expect, vi } from 'vitest'
import { useAsync } from '@/composables/useAsync'

describe('useAsync', () => {
  it('tracks loading and data on success', async () => {
    const fn = vi.fn(() => Promise.resolve('result'))
    const { loading, data, error, run } = useAsync(fn)

    expect(loading.value).toBe(false)
    const promise = run('arg')
    expect(loading.value).toBe(true)
    const result = await promise

    expect(result).toBe('result')
    expect(data.value).toBe('result')
    expect(error.value).toBeNull()
    expect(loading.value).toBe(false)
    expect(fn).toHaveBeenCalledWith('arg')
  })

  it('captures error message on failure', async () => {
    const fn = vi.fn(() => Promise.reject({ response: { data: { message: 'boom' } } }))
    const { error, run, loading } = useAsync(fn)

    await expect(run()).rejects.toBeTruthy()
    expect(error.value).toBe('boom')
    expect(loading.value).toBe(false)
  })
})
