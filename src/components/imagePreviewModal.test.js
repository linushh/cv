import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

import imagePreviewModal from '@/components/imagePreviewModal.vue'

function keydown(key, options = {}) {
  const event = new KeyboardEvent('keydown', { key, cancelable: true, ...options })
  document.dispatchEvent(event)
  return event
}

function mountModal(props = {}, slot = '<img class="content" />') {
  // No attachTo: @vue/test-utils 2.5 requires Vue 3.5 for it, project is on 3.4.
  // Teleported content still lands in document.body, which is all these tests need.
  return mount(imagePreviewModal, {
    props,
    slots: { default: slot },
  })
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('imagePreviewModal', () => {
  it('renders nothing while closed', () => {
    mountModal({ open: false })

    expect(document.body.querySelector('.preview-modal')).toBeNull()
  })

  it('focuses the modal on open and restores focus on close', async () => {
    const opener = document.createElement('button')
    document.body.appendChild(opener)
    opener.focus()

    const wrapper = mountModal({ open: false, label: 'Preview' })
    await wrapper.setProps({ open: true })
    await nextTick()

    const modal = document.body.querySelector('.preview-modal')
    expect(document.activeElement).toBe(modal)

    await wrapper.setProps({ open: false })
    await nextTick()

    expect(document.activeElement).toBe(opener)
    wrapper.unmount()
  })

  it('emits close on Escape and on overlay click', async () => {
    const wrapper = mountModal({ open: true, label: 'Preview' })
    await nextTick()

    keydown('Escape')
    expect(wrapper.emitted('close')).toHaveLength(1)

    const modal = document.body.querySelector('.preview-modal')
    modal.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    expect(wrapper.emitted('close')).toHaveLength(2)

    wrapper.unmount()
  })

  it('keeps Tab on the container when cycleFocus is false', async () => {
    const wrapper = mountModal({ open: true, label: 'Preview' })
    await nextTick()

    const event = keydown('Tab')

    expect(event.defaultPrevented).toBe(true)
    expect(document.activeElement).toBe(document.body.querySelector('.preview-modal'))
    wrapper.unmount()
  })

  it('cycles Tab through focusable slot content when cycleFocus is true', async () => {
    const wrapper = mountModal(
      { open: false, label: 'Preview', cycleFocus: true },
      '<button tabindex="0" class="first">a</button><button tabindex="0" class="second">b</button>',
    )
    await wrapper.setProps({ open: true })
    await nextTick()

    const modal = document.body.querySelector('.preview-modal')
    const first = document.body.querySelector('.first')
    const second = document.body.querySelector('.second')
    expect(document.activeElement).toBe(modal)

    keydown('Tab')
    expect(document.activeElement).toBe(first)

    keydown('Tab')
    expect(document.activeElement).toBe(second)

    keydown('Tab')
    expect(document.activeElement).toBe(modal)

    keydown('Tab', { shiftKey: true })
    expect(document.activeElement).toBe(second)

    wrapper.unmount()
  })

  it('emits navigate on arrow keys only when navigable', async () => {
    const wrapper = mountModal({ open: true, label: 'Preview', navigable: true })
    await nextTick()

    keydown('ArrowRight')
    keydown('ArrowLeft')
    expect(wrapper.emitted('navigate')).toEqual([[1], [-1]])
    wrapper.unmount()

    const plain = mountModal({ open: true, label: 'Preview' })
    await nextTick()

    keydown('ArrowRight')
    expect(plain.emitted('navigate')).toBeUndefined()
    plain.unmount()
  })

  it('ignores keys while closed', async () => {
    const wrapper = mountModal({ open: false, label: 'Preview', navigable: true })

    keydown('Escape')
    keydown('ArrowRight')

    expect(wrapper.emitted('close')).toBeUndefined()
    expect(wrapper.emitted('navigate')).toBeUndefined()
    wrapper.unmount()
  })
})
