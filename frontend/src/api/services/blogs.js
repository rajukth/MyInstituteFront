import { assetUrl } from '../../utils/assets.js'
import http from '../http'
import { USE_MOCK } from '../../config/env'
import { mockResolve, notFound, mockReject } from '../mockAdapter'
import { blogs as mockBlogData } from '../../mocks/blogs'
import { blogSidebar } from '../../mocks/blogSidebar'

let blogs = mockBlogData.map((post) => ({ ...post, comments: [...post.comments] }))

function buildPage(params = {}) {
  const { category = '', tag = '', search = '', page = 1, pageSize = 5 } = params
  const normalizedCategory = String(category).toLowerCase()
  const normalizedTag = String(tag).toLowerCase()
  const normalizedSearch = String(search).trim().toLowerCase()

  const filtered = blogs.filter((post) => {
    const matchesCategory =
      !normalizedCategory ||
      post.categories.some((item) => item.toLowerCase() === normalizedCategory)
    const matchesTag =
      !normalizedTag || post.tags.some((item) => item.toLowerCase() === normalizedTag)
    const matchesSearch =
      !normalizedSearch ||
      post.title.toLowerCase().includes(normalizedSearch) ||
      post.excerpt.toLowerCase().includes(normalizedSearch)
    return matchesCategory && matchesTag && matchesSearch
  })

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages)
  const start = (currentPage - 1) * pageSize
  const items = filtered.slice(start, start + pageSize).map(({ content, ...summary }) => summary)

  return { items, total, page: currentPage, pageSize, totalPages }
}

export async function getBlogs(params) {
  if (USE_MOCK) return mockResolve(buildPage(params))
  const { data } = await http.get('/blogs', { params })
  return data
}

export async function getBlogBySlug(slug) {
  if (USE_MOCK) {
    const post = blogs.find((item) => item.slug === slug)
    if (!post) return notFound('Blog post')
    return mockResolve(post)
  }
  const { data } = await http.get(`/blogs/${encodeURIComponent(slug)}`)
  return data
}

export async function getBlogSidebar() {
  if (USE_MOCK) {
    const recentPosts = [...blogs]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 4)
      .map((post, index) => ({
        id: post.id,
        slug: post.slug,
        title: post.title,
        // Sidebar thumbnails are the small 80x80 template assets, not post covers.
        image: assetUrl(`img/post/post_${index + 1}.png`),
        date: post.date,
      }))
    return mockResolve({ ...blogSidebar, recentPosts })
  }
  const { data } = await http.get('/blogs/sidebar')
  return data
}

export async function submitComment(slug, payload) {
  if (USE_MOCK) {
    if (!payload?.name?.trim() || !payload?.message?.trim()) {
      return mockReject(422, 'Name and comment are required')
    }
    const post = blogs.find((item) => item.slug === slug)
    if (!post) return notFound('Blog post')
    const comment = {
      id: Date.now(),
      name: payload.name.trim(),
      avatar: assetUrl('img/comment/comment_1.png'),
      date: new Date().toLocaleString(),
      text: payload.message.trim(),
    }
    post.comments = [...post.comments, comment]
    post.commentCount = post.comments.length
    return mockResolve(comment)
  }
  const { data } = await http.post(`/blogs/${encodeURIComponent(slug)}/comments`, payload)
  return data
}
