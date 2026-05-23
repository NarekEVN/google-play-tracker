export interface App {
  id: string
  packageName: string
  displayName: string
  notes?: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Screenshot {
  id: string
  appId: string
  fileUrl: string
  takenAt: string
  triggerType: 'auto' | 'manual'
  metadata?: {
    title?: string
    rating?: number
    reviews?: number
  } | null
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
  }
}

export interface CreateAppDto {
  packageName: string
  displayName: string
  notes?: string
}

export interface UpdateAppDto {
  displayName?: string
  notes?: string
  isActive?: boolean
}
