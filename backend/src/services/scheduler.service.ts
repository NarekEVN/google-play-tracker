import cron from 'node-cron'
import { env } from '../config/env'
import { logger } from '../config/logger'
import { runScreenshotJob } from '../jobs/screenshot.job'

const log = logger.child({ module: 'scheduler' })

let task: cron.ScheduledTask | null = null

export const schedulerService = {
  start() {
    task = cron.schedule(env.SCREENSHOT_CRON, runScreenshotJob)
    log.info({ schedule: env.SCREENSHOT_CRON }, 'Cron started')
  },

  stop() {
    task?.stop()
    log.info('Cron stopped')
  },
}
