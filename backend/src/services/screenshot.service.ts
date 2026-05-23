import { screenshotRepository } from '../repositories/screenshot.repository'
import { appRepository } from '../repositories/app.repository'
import { NotFoundError } from '../types/errors'
import type { ScreenshotQueryParams } from '../types/screenshot.types'

export const screenshotService = {
  async getTimeline(appId: string, params: ScreenshotQueryParams) {
    const app = await appRepository.findById(appId)
    if (!app) throw new NotFoundError(`App ${appId} not found`)

    const result = await screenshotRepository.findByAppId(appId, params)

    return {
      data: result.data.map((s) => ({
        id: s.id,
        appId: s.appId,
        fileUrl: `/screenshots/${s.filePath}`,
        takenAt: s.takenAt,
        triggerType: s.triggerType,
        metadata: s.metadata,
      })),
      pagination: {
        page: result.page,
        limit: result.limit,
        total: result.total,
      },
    }
  },
}
