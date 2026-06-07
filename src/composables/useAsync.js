import { ref } from 'vue'

/**
 * Wraps an async function with loading + error state for use in components.
 */
export function useAsync(fn) {
  const loading = ref(false)
  const error = ref(null)
  const data = ref(null)

  async function run(...args) {
    loading.value = true
    error.value = null
    try {
      data.value = await fn(...args)
      return data.value
    } catch (e) {
      error.value = e.response?.data?.message || e.message || 'Something went wrong'
      throw e
    } finally {
      loading.value = false
    }
  }

  return { loading, error, data, run }
}
