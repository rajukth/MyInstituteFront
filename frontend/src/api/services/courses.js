import http from '../http'
import { USE_MOCK } from '../../config/env'
import { mockResolve, mockReject, notFound } from '../mockAdapter'
import { courses as mockCourses } from '../../mocks/courses'

export async function getCourses() {
  if (USE_MOCK) return mockResolve(mockCourses)
  const { data } = await http.get('/courses')
  return data
}

export async function getCourseBySlug(slug) {
  if (USE_MOCK) {
    const course = mockCourses.find((item) => item.slug === slug)
    if (!course) return notFound('Course')
    return mockResolve(course)
  }
  const { data } = await http.get(`/courses/${encodeURIComponent(slug)}`)
  return data
}

export async function submitCourseFeedback(slug, payload) {
  if (USE_MOCK) {
    if (!payload?.feedback || !payload.feedback.trim()) {
      return mockReject(422, 'Please enter your feedback')
    }
    const course = mockCourses.find((item) => item.slug === slug)
    if (!course) return notFound('Course')
    return mockResolve({ success: true, message: 'Thanks for your feedback.' })
  }
  const { data } = await http.post(`/courses/${encodeURIComponent(slug)}/feedback`, payload)
  return data
}
