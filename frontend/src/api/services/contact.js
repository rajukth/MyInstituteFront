import http from '../http'
import { USE_MOCK } from '../../config/env'
import { mockResolve, mockReject } from '../mockAdapter'

function validateContact(payload) {
  const errors = {}
  if (!payload?.name || payload.name.trim().length < 2) {
    errors.name = 'Your name must consist of at least 2 characters'
  }
  if (!payload?.email || !/^\S+@\S+\.\S+$/.test(payload.email)) {
    errors.email = 'Please enter a valid email address'
  }
  if (!payload?.subject || payload.subject.trim().length < 4) {
    errors.subject = 'Your subject must consist of at least 4 characters'
  }
  if (!payload?.message || payload.message.trim().length < 20) {
    errors.message = 'Your message must consist of at least 20 characters'
  }
  return errors
}

export async function submitContact(payload) {
  if (USE_MOCK) {
    const errors = validateContact(payload)
    if (Object.keys(errors).length) {
      return mockReject(422, 'Please correct the highlighted fields', errors)
    }
    return mockResolve({
      success: true,
      message: 'The message has been sent.',
    })
  }
  const { data } = await http.post('/contact', payload)
  return data
}

export async function subscribeNewsletter(email) {
  if (USE_MOCK) {
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return mockReject(422, 'Please enter a valid email address')
    }
    return mockResolve({ success: true, message: 'Subscribed successfully.' })
  }
  const { data } = await http.post('/newsletter', { email })
  return data
}
