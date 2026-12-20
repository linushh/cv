import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

import i18n, { setLocale } from '@/i18n'
import keyboardActivate from '@/directives/keyboardActivate'
import gallery from '@/components/gallery.vue'

const project = {
  id: 'todo',
  titleKey: 'projects.todoTitle',
  images: [{ src: 'a.png' }, { src: 'b.png' }, { src: 'c.png' }],
  frontend: 'https://example.com/frontend',
  backend: null,
  frontendNameKey: 'projects.todoFrontendName',
  backendNameKey: null,
}

function mountGallery() {
  // No attachTo: @vue/test-utils 2.5 requires Vue 3.5 for it, project is on 3.4.
  // Append the root manually so focus() works on the grid images.
  const wrapper = mount(gallery, {
    props: { project },
    global: {
      plugins: [i18n],
      directives: { lazy: {}, keyboardActivate },
    },
  })
  document.body.appendChild(wrapper.element)
  return wrapper
}

function keydown(key) {
  document.dispatchEvent(new KeyboardEvent('keydown', { key, cancelable: true }))
}

function modalImage() {
  return document.body.querySelector('.preview-modal img.preview')
}

beforeEach(() => {
  localStorage.clear()
  setLocale('en')
})

afterEach(() => {
  document.body.innerHTML = ''
})

describe('gallery', () => {
  it('renders the project links with translated names', () => {
    const wrapper = mountGallery()

    const links = wrapper.findAll('.gallery-links a')
    expect(links).toHaveLength(1)
    expect(links[0].attributes('href')).toBe('https://example.com/frontend')
    expect(links[0].text()).toBe('Todo Application: frontend, vue, java')
    wrapper.unmount()
  })

  it('opens the preview on click and closes on Escape', async () => {
    const wrapper = mountGallery()

    await wrapper.findAll('.image-grid img')[0].trigger('click')
    await nextTick()

    expect(modalImage().getAttribute('src')).toContain('a.png')

    keydown('Escape')
    await nextTick()

    expect(document.body.querySelector('.preview-modal')).toBeNull()
    wrapper.unmount()
  })

  it('opens the preview with Enter on a grid image', async () => {
    const wrapper = mountGallery()
    const first = wrapper.findAll('.image-grid img')[0]

    expect(first.attributes('role')).toBe('button')
    expect(first.attributes('tabindex')).toBe('0')

    await first.trigger('keydown', { key: 'Enter' })
    await nextTick()

    expect(modalImage().getAttribute('src')).toContain('a.png')
    wrapper.unmount()
  })

  it('navigates with arrow keys and stops at the ends', async () => {
    const wrapper = mountGallery()

    await wrapper.findAll('.image-grid img')[0].trigger('click')
    await nextTick()

    keydown('ArrowLeft')
    await nextTick()
    expect(modalImage().getAttribute('src')).toContain('a.png')

    keydown('ArrowRight')
    await nextTick()
    expect(modalImage().getAttribute('src')).toContain('b.png')

    keydown('ArrowRight')
    await nextTick()
    keydown('ArrowRight')
    await nextTick()
    expect(modalImage().getAttribute('src')).toContain('c.png')

    wrapper.unmount()
  })

  it('switches images from the filmstrip', async () => {
    const wrapper = mountGallery()

    await wrapper.findAll('.image-grid img')[0].trigger('click')
    await nextTick()

    const filmstripImages = document.body.querySelectorAll('.filmstrip img')
    expect(filmstripImages).toHaveLength(3)

    filmstripImages[2].dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()

    expect(modalImage().getAttribute('src')).toContain('c.png')
    wrapper.unmount()
  })

  it('restores focus to the grid image when the preview closes', async () => {
    const wrapper = mountGallery()
    const first = wrapper.findAll('.image-grid img')[0]

    first.element.focus()
    expect(document.activeElement).toBe(first.element)

    await first.trigger('click')
    await nextTick()
    await nextTick()

    expect(document.activeElement).toBe(document.body.querySelector('.preview-modal'))

    keydown('Escape')
    await nextTick()

    expect(document.activeElement).toBe(first.element)
    wrapper.unmount()
  })
})
