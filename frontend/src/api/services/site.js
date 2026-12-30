import http from '../http'
import { USE_MOCK } from '../../config/env'
import { mockResolve } from '../mockAdapter'
import { site } from '../../mocks/site'

export async function getSiteSettings() {
  if (USE_MOCK) return mockResolve(site)
  const { data } = await http.get('/site')
  return data
}
