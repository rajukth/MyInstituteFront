import { defineStore } from 'pinia'
import { getSiteSettings } from '../api/services/site'

export const useSiteStore = defineStore('site', {
  state: () => ({
    settings: null,
    loading: false,
    error: null,
    loaded: false,
  }),
  actions: {
    async fetchSite(force = false) {
      if (this.loaded && !force) return this.settings
      this.loading = true
      this.error = null
      try {
        this.settings = await getSiteSettings()
        this.loaded = true
        return this.settings
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})
