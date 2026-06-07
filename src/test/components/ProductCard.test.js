import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import ProductCard from '@/components/ProductCard.vue'
import { useCartStore } from '@/stores/cart'

vi.mock('vue-router', () => ({
  useRouter: () => ({ push: vi.fn() }),
}))

const product = {
  id: 1,
  name: 'Latte',
  description: 'Smooth espresso with milk',
  price: 33000,
  stock: 5,
  imageUrl: 'http://img',
  categoryName: 'Coffee',
}

describe('ProductCard', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renders product info', () => {
    const wrapper = mount(ProductCard, { props: { product } })
    expect(wrapper.text()).toContain('Latte')
    expect(wrapper.text()).toContain('Coffee')
  })

  it('shows low-stock badge when stock <= 10', () => {
    const wrapper = mount(ProductCard, { props: { product } })
    expect(wrapper.text()).toContain('Low stock')
  })

  it('adds product to cart on click', async () => {
    const wrapper = mount(ProductCard, { props: { product } })
    const cart = useCartStore()
    await wrapper.find('[data-testid="add-to-cart"]').trigger('click')
    expect(cart.count).toBe(1)
  })
})
