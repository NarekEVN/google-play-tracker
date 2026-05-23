import type { Request, Response, NextFunction } from 'express'
import { screenshotService } from '../services/screenshot.service'
import type { ScreenshotQueryParams } from '../types/screenshot.types'

export const screenshotController = {
  async getTimeline(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await screenshotService.getTimeline(
        req.params.id,
        req.query as unknown as ScreenshotQueryParams,
      )
      res.json(result)
    } catch (err) {
      next(err)
    }
  },
}
