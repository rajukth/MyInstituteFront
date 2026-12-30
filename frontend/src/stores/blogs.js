import { defineStore } from 'pinia'
import {
  getBlogs,
  getBlogBySlug,
  getBlogSidebar,
  submitComment as postComment,
} from '../api/services/blogs'

export const useBlogsStore = defineStore('blogs', {
  state: () => ({
    list: [],
    meta: { total: 0, page: 1, pageSize: 5, totalPages: 1 },
    sidebar: null,
    current: null,
    loading: false,
    currentLoading: false,
    sidebarLoading: false,
    error: null,
    loaded: false,
  }),
  actions: {
    async fetchBlogs(params = {}) {
      this.loading = true
      this.error = null
      try {
        const result = await getBlogs(params)
        this.list = result.items
        this.meta = {
          total: result.total,
          page: result.page,
          pageSize: result.pageSize,
          totalPages: result.totalPages,
        }
        this.loaded = true
        return result
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.loading = false
      }
    },
    async fetchSidebar() {
      if (this.sidebar) return this.sidebar
      this.sidebarLoading = true
      try {
        this.sidebar = await getBlogSidebar()
        return this.sidebar
      } finally {
        this.sidebarLoading = false
      }
    },
    async fetchBlog(slug) {
      this.currentLoading = true
      this.error = null
      this.current = null
      try {
        this.current = await getBlogBySlug(slug)
        return this.current
      } catch (error) {
        this.error = error.message
        throw error
      } finally {
        this.currentLoading = false
      }
    },
    async submitComment(slug, payload) {
      const comment = await postComment(slug, payload)
      if (this.current && this.current.slug === slug) {
        this.current.comments = [...this.current.comments, comment]
        this.current.commentCount = this.current.comments.length
      }
      return comment
    },
  },
})

