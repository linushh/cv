import { describe, expect, it } from 'vitest'
import pageTitle from '@/service/pageTitle'

const navItems = [
  { path: '/', labelKey: 'nav.home' },
  { path: '/skills', labelKey: 'nav.skills' },
]
const translate = (key) => `t:${key}`

describe('getPageTitle', () => {
  it('joins the translated page label and the name', () => {
    const title = pageTitle.getPageTitle({ navItems, path: '/skills', translate, name: 'Ada' })
    expect(title).toBe('t:nav.skills | Ada')
  })

  it('falls back to the name for an unknown path', () => {
    const title = pageTitle.getPageTitle({ navItems, path: '/missing', translate, name: 'Ada' })
    expect(title).toBe('Ada')
  })
})
