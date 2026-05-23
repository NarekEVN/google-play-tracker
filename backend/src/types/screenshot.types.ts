import { z } from 'zod'

export const screenshotQuerySchema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(100).optional(),
  from: z.string().optional(),
  to: z.string().optional(),
})

export type ScreenshotQueryParams = z.infer<typeof screenshotQuerySchema>

export interface ScreenshotMetadata {
  title?: string
  rating?: number
  reviews?: number
}

export interface CreateScreenshotDto {
  appId: string
  filePath: string
  triggerType: 'auto' | 'manual'
  metadata?: ScreenshotMetadata
}
