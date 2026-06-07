import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import EmptyState from '@/components/EmptyState.vue'

describe('EmptyState', () => {
  it('renders title and subtitle', () => {
    const wrapper = mount(EmptyState, { props: { title: 'Empty', subtitle: 'Nothing' } })
    expect(wrapper.text()).toContain('Empty')
    expect(wrapper.text()).toContain('Nothing')
  })

  it('renders slot content', () => {
    const wrapper = mount(EmptyState, {
      props: { title: 'X' },
      slots: { default: '<button>Action</button>' },
    })
    expect(wrapper.html()).toContain('Action')
  })
})
