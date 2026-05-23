import { request } from './client'
import type { App, CreateAppDto, UpdateAppDto } from '../types'

export const appsApi = {
  list: async () => {
    const { data } = await request<{ data: App[] }>('/apps')
    return data
  },

  get: async (id: string) => {
    const { data } = await request<{ data: App }>(`/apps/${id}`)
    return data
  },

  create: async (body: CreateAppDto) => {
    const { data } = await request<{ data: App }>('/apps', {
      method: 'POST',
      body: JSON.stringify(body),
    })
    return data
  },

  update: async (id: string, body: UpdateAppDto) => {
    const { data } = await request<{ data: App }>(`/apps/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    })
    return data
  },

  delete: (id: string) => request<void>(`/apps/${id}`, { method: 'DELETE' }),
}
