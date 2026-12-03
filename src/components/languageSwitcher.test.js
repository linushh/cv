import { beforeEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'

import i18n, { languages, setLocale } from '@/i18n'
import LanguageSwitcher from '@/components/languageSwitcher.vue'

function mountSwitcher() {
  return mount(LanguageSwitcher, {
    global: {
      plugins: [i18n],
    },
  })
}

beforeEach(() => {
  localStorage.clear()
  setLocale('en')
})

describe('languageSwitcher', () => {
  it('renders one option per language', () => {
    const wrapper = mountSwitcher()

    const options = wrapper.findAll('select option')
    expect(options.map((option) => option.text())).toEqual(
      languages.map((language) => language.label),
    )
  })

  it('selects the current locale', () => {
    setLocale('sv')
    const wrapper = mountSwitcher()

    expect(wrapper.find('select').element.value).toBe('sv')
  })

  it('labels the select for screen readers', () => {
    const wrapper = mountSwitcher()

    expect(wrapper.find('select').attributes('aria-label')).toBe('Language')
  })

  it('switches the locale on change', async () => {
    const wrapper = mountSwitcher()

    await wrapper.find('select').setValue('de')

    expect(i18n.global.locale).toBe('de')
    expect(wrapper.find('select').element.value).toBe('de')
  })
})
