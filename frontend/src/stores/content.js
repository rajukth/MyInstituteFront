import { defineStore } from 'pinia'
import {
  getTestimonials,
  getStats,
  getFeatures,
  getLearningSections,
  getElementsShowcase,
} from '../api/services/content'

export const useContentStore = defineStore('content', {
  state: () => ({
    testimonials: [],
    stats: [],
    features: { section: null, items: [] },
    learningSections: null,
    elements: null,
    loading: false,
    error: null,
    loaded: false,
  }),
  actions: {
    async fetchContent(force = false) {
      if (this.loaded && !force) return
      this.loading = true
      this.error = null
      try {
        const [testimonials, stats, features, learningSections, elements] =
          await Promise.all([
            getTestimonials(),
            getStats(),
            getFeatures(),
            getLearningSections(),
            getElementsShowcase(),
          ])
        this.testimonials = testimonials
        this.stats = stats
        this.features = features
        this.learningSections = learningSections
        this.elements = elements
        this.loaded = true
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})
