import { z } from 'zod'

export const createAppSchema = z.object({
  packageName: z
    .string()
    .min(1)
    .regex(
      /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/,
      'Invalid Android package name format',
    ),
  displayName: z.string().min(1).max(255),
  notes: z.string().optional(),
})

export const updateAppSchema = z.object({
  displayName: z.string().min(1).max(255).optional(),
  notes: z.string().optional(),
  isActive: z.boolean().optional(),
})

export type CreateAppDto = z.infer<typeof createAppSchema>
export type UpdateAppDto = z.infer<typeof updateAppSchema>
