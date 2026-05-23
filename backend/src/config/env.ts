import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().min(1),
  SCREENSHOT_CRON: z.string().default('0 */6 * * *'),
  SCREENSHOT_BASE_PATH: z.string().default('./screenshots'),
  PLAYWRIGHT_TIMEOUT_MS: z.coerce.number().default(30000),
})

export const env = envSchema.parse(process.env)
