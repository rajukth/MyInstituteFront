export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'
export const MOCK_DELAY = Number(import.meta.env.VITE_MOCK_DELAY ?? 150)
