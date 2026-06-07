import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StatCard from '@/components/StatCard.vue'

describe('StatCard', () => {
  it('renders label and value', () => {
    const wrapper = mount(StatCard, { props: { label: 'Revenue', value: '123' } })
    expect(wrapper.text()).toContain('Revenue')
    expect(wrapper.text()).toContain('123')
  })

  it('applies accent color', () => {
    const wrapper = mount(StatCard, { props: { label: 'X', value: '1', accent: 'pink' } })
    expect(wrapper.html()).toContain('cyber-pink')
  })
})
