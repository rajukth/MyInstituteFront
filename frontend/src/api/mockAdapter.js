import { MOCK_DELAY } from '../config/env'

export function mockResolve(data, delay = MOCK_DELAY) {
  const clone = data === undefined ? data : JSON.parse(JSON.stringify(data))
  return new Promise((resolve) => setTimeout(() => resolve(clone), delay))
}

export function mockReject(status, message, details) {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(Object.assign(new Error(message), { status, details }))
    }, MOCK_DELAY)
  })
}

export function notFound(resource) {
  return mockReject(404, `${resource} not found`)
}
