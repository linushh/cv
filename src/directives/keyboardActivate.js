// Makes an element activate like a button from the keyboard: adds role="button"
// and tabindex="0", and calls the bound function on Enter or Space.
// Works on plain elements and on single-root components (applies to the root).
export default {
  mounted(el, binding) {
    el.setAttribute('role', 'button')
    el.setAttribute('tabindex', '0')
    el.keyboardActivateValue = binding.value
    el.keyboardActivateHandler = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        el.keyboardActivateValue(event)
      }
    }
    el.addEventListener('keydown', el.keyboardActivateHandler)
  },

  updated(el, binding) {
    el.keyboardActivateValue = binding.value
  },

  unmounted(el) {
    el.removeEventListener('keydown', el.keyboardActivateHandler)
    delete el.keyboardActivateHandler
    delete el.keyboardActivateValue
  },
}
