import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import StatusBadge from '@/components/StatusBadge.vue'

describe('StatusBadge', () => {
  it('renders the status text', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'PAID' } })
    expect(wrapper.text()).toBe('PAID')
  })

  it('applies a color class for known status', () => {
    const wrapper = mount(StatusBadge, { props: { status: 'COMPLETED' } })
    expect(wrapper.classes().join(' ')).toContain('green')
  })
})
