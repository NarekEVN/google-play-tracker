import { scraperService } from './scraper.service'
import { sseService } from './sse.service'
import { screenshotRepository } from '../repositories/screenshot.repository'
import { appRepository } from '../repositories/app.repository'
import { NotFoundError } from '../types/errors'
import type { TriggerType } from '../types/sync.types'

export const syncService = {
  async syncApp(appId: string, triggerType: TriggerType) {
    const app = await appRepository.findById(appId)
    if (!app) throw new NotFoundError(`App ${appId} not found`)

    const { filePath, metadata } = await scraperService.capture(app.packageName)
    const screenshot = await screenshotRepository.create({ appId, filePath, triggerType, metadata })

    sseService.emit(appId, 'sync:complete', { screenshotId: screenshot.id })
    return screenshot
  },
}
