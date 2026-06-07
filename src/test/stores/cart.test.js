import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '@/stores/cart'

const product = { id: 1, name: 'Latte', price: 33000, imageUrl: 'x' }

describe('cart store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds an item', () => {
    const cart = useCartStore()
    cart.add(product)
    expect(cart.items).toHaveLength(1)
    expect(cart.count).toBe(1)
  })

  it('increments quantity when adding the same product', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.add(product, 2)
    expect(cart.items).toHaveLength(1)
    expect(cart.count).toBe(3)
  })

  it('computes total', () => {
    const cart = useCartStore()
    cart.add(product, 2)
    expect(cart.total).toBe(66000)
  })

  it('updates quantity with a minimum of 1', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.updateQuantity(1, 0)
    expect(cart.items[0].quantity).toBe(1)
  })

  it('removes an item', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.remove(1)
    expect(cart.isEmpty).toBe(true)
  })

  it('clears the cart', () => {
    const cart = useCartStore()
    cart.add(product)
    cart.clear()
    expect(cart.items).toHaveLength(0)
  })
})
