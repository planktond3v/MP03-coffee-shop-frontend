import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import LoadingGrid from '@/components/LoadingGrid.vue'
import StarBackground from '@/components/StarBackground.vue'

describe('LoadingGrid', () => {
  it('renders the requested number of skeletons', () => {
    const wrapper = mount(LoadingGrid, { props: { count: 6 } })
    expect(wrapper.findAll('.shimmer').length).toBeGreaterThanOrEqual(6)
  })

  it('defaults to 8 skeletons', () => {
    const wrapper = mount(LoadingGrid)
    expect(wrapper.findAll('.glass').length).toBe(8)
  })
})

describe('StarBackground', () => {
  it('renders star particles', () => {
    const wrapper = mount(StarBackground)
    expect(wrapper.findAll('span').length).toBe(80)
    expect(wrapper.find('.cyber-grid').exists()).toBe(true)
  })
})
