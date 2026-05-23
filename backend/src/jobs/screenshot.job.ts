import { logger } from '../config/logger'
import { appRepository } from '../repositories/app.repository'
import { syncService } from '../services/sync.service'

const log = logger.child({ module: 'job' })

export const runScreenshotJob = async () => {
  log.info('Screenshot job started')
  const apps = await appRepository.findAllActive()

  for (const app of apps) {
    await syncService
      .syncApp(app.id, 'auto')
      .catch((err) => log.error({ err, packageName: app.packageName }, 'Failed to sync app'))
  }

  log.info({ count: apps.length }, 'Screenshot job complete')
}
