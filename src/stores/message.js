import { defineStore } from 'pinia'

// Global toast/alert messages, formerly pushed through the event bus
// (formerly pushed through a Vue 2 event bus).
export const useMessageStore = defineStore('message', {
  state: () => ({
    messages: []
  }),
  actions: {
    push (message, status = 'warning') {
      const timestamp = Math.floor(new Date() / 1000)
      this.messages.push({ message, status, timestamp })
      this.removeWithTiming(timestamp)
    },
    remove (index) {
      this.messages.splice(index, 1)
    },
    removeWithTiming (timestamp) {
      setTimeout(() => {
        this.messages.forEach((item, i) => {
          if (item.timestamp === timestamp) {
            this.messages.splice(i, 1)
          }
        })
      }, 3000)
    }
  }
})
