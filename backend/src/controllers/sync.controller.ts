import type { Request, Response, NextFunction } from 'express'
import { logger } from '../config/logger'
import { appRepository } from '../repositories/app.repository'
import { syncService } from '../services/sync.service'

const log = logger.child({ module: 'sync' })

export const syncController = {
  syncOne(req: Request, res: Response, _next: NextFunction) {
    const { id } = req.params
    syncService
      .syncApp(id, 'manual')
      .catch((err) => log.error({ err, appId: id }, 'Manual sync failed'))
    res.status(202).json({ message: 'Sync queued', appId: id })
  },

  async syncAll(req: Request, res: Response, next: NextFunction) {
    try {
      const apps = await appRepository.findAllActive()
      for (const app of apps) {
        syncService
          .syncApp(app.id, 'manual')
          .catch((err) => log.error({ err, appId: app.id }, 'Manual sync failed'))
      }
      res.status(202).json({ message: 'Sync queued for all active apps', count: apps.length })
    } catch (err) {
      next(err)
    }
  },
}
