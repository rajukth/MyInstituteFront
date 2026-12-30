import { defineStore } from 'pinia'
import { getCourses, getCourseBySlug } from '../api/services/courses'

export const useCoursesStore = defineStore('courses', {
  state: () => ({
    list: [],
    current: null,
    loading: false,
    error: null,
    loaded: false,
  }),
  actions: {
    async fetchCourses(force = false) {
      if (this.loaded && !force) return this.list
      this.loading = true
      this.error = null
      try {
        this.list = await getCourses()
        this.loaded = true
        return this.list
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    async fetchCourse(slug) {
      this.loading = true
      this.error = null
      this.current = null
      try {
        this.current = await getCourseBySlug(slug)
        return this.current
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
  },
})
