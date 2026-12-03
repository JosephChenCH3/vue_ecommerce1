import { defineStore } from 'pinia'

const STORAGE_KEY = 'Cart'

function readStorage () {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// Local-storage cart (items added on the storefront, before checkout).
// Item shape is unchanged from the Vue 2 version: { product, qty, timestamp }.
export const useCartStore = defineStore('cart', {
  state: () => ({
    items: readStorage()
  }),
  getters: {
    count: (state) => state.items.length,
    total: (state) => state.items.reduce((prev, item) => prev + (item.product.price * item.qty), 0)
  },
  actions: {
    loadFromStorage () {
      this.items = readStorage()
    },
    persist () {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
    },
    // Returns true when added, false when the product is already in the cart.
    addItem (product, qty = 1) {
      this.loadFromStorage()
      if (this.items.some((element) => element.product.id === product.id)) {
        return false
      }
      this.items.push({ product, qty, timestamp: Math.floor(Date.now()) })
      this.persist()
      return true
    },
    removeItem (item) {
      const index = this.items.indexOf(item)
      if (index !== -1) this.items.splice(index, 1)
      this.persist()
    },
    clear () {
      this.items = []
      this.persist()
    }
  }
})
