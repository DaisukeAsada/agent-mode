import { defineStore } from 'pinia'

export const useErrorStore = defineStore('error', {
  state: () => ({
    globalError: null as string | null,
    notificationError: null as string | null,
    notificationSuccess: null as string | null,
    showNotification: false,
  }),

  actions: {
    setGlobalError(error: string | null) {
      this.globalError = error
    },

    setNotificationError(error: string | null) {
      this.notificationError = error
      this.notificationSuccess = null
      this.showNotification = !!error
    },

    setNotificationSuccess(message: string | null) {
      this.notificationSuccess = message
      this.notificationError = null
      this.showNotification = !!message
    },

    clearNotification() {
      this.notificationError = null
      this.notificationSuccess = null
      this.showNotification = false
    },

    clearAllErrors() {
      this.globalError = null
      this.clearNotification()
    },
  },
})
