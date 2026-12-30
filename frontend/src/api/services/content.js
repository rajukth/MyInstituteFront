import http from '../http'
import { USE_MOCK } from '../../config/env'
import { mockResolve } from '../mockAdapter'
import { testimonials } from '../../mocks/testimonials'
import { stats } from '../../mocks/stats'
import { features, featureSection } from '../../mocks/features'
import { learningSections } from '../../mocks/learningSections'
import { elementsShowcase } from '../../mocks/elements'

export async function getTestimonials() {
  if (USE_MOCK) return mockResolve(testimonials)
  const { data } = await http.get('/testimonials')
  return data
}

export async function getStats() {
  if (USE_MOCK) return mockResolve(stats)
  const { data } = await http.get('/stats')
  return data
}

export async function getFeatures() {
  if (USE_MOCK) return mockResolve({ section: featureSection, items: features })
  const { data } = await http.get('/features')
  return data
}

export async function getLearningSections() {
  if (USE_MOCK) return mockResolve(learningSections)
  const { data } = await http.get('/content/learning-sections')
  return data
}

export async function getElementsShowcase() {
  if (USE_MOCK) return mockResolve(elementsShowcase)
  const { data } = await http.get('/content/elements')
  return data
}
