import { Modal } from 'bootstrap'

export function showModal (id) {
  const el = document.getElementById(id)
  if (el) Modal.getOrCreateInstance(el).show()
}

export function hideModal (id) {
  const el = document.getElementById(id)
  if (el) {
    const instance = Modal.getInstance(el)
    if (instance) instance.hide()
  }
}
