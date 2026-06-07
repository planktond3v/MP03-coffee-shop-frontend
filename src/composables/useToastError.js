import { useToast } from 'vue-toastification'

export function useToastError() {
  const toast = useToast()
  return (error, fallback = 'Request failed') => {
    const message = error?.response?.data?.message || error?.message || fallback
    toast.error(message)
  }
}
