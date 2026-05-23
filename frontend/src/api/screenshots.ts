import { request } from './client'
import type { Screenshot, PaginatedResponse } from '../types'

export interface ScreenshotQuery {
  page?: number
  limit?: number
  from?: string
  to?: string
}

export const screenshotsApi = {
  list: (appId: string, query: ScreenshotQuery = {}) => {
    const params = new URLSearchParams()
    if (query.page) params.set('page', String(query.page))
    if (query.limit) params.set('limit', String(query.limit))
    if (query.from) params.set('from', query.from)
    if (query.to) params.set('to', query.to)
    const qs = params.toString()
    return request<PaginatedResponse<Screenshot>>(`/apps/${appId}/screenshots${qs ? `?${qs}` : ''}`)
  },
  syncOne: (appId: string) =>
    request<{ message: string; appId: string }>(`/apps/${appId}/sync`, {
      method: 'POST',
    }),
  syncAll: () => request<{ message: string }>('/sync', { method: 'POST' }),
}
