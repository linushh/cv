function getPageTitle({ navItems, path, translate, name }) {
  const current = navItems.find((item) => item.path === path)
  return current ? `${translate(current.labelKey)} | ${name}` : name
}

export default {
  getPageTitle,
}
