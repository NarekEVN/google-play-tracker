import { Router } from 'express'
import type { Request, Response } from 'express'
import { appRouter } from './app.routes'
import { screenshotRouter } from './screenshot.routes'
import { syncRouter } from './sync.routes'
import { syncController } from '../controllers/sync.controller'

const router = Router()

router.get('/health', (_req: Request, res: Response) => res.json({ status: 'ok' }))
router.use('/apps', appRouter)
router.use('/apps/:id/screenshots', screenshotRouter)
router.use('/apps/:id/sync', syncRouter)
router.post('/sync', syncController.syncAll)

export { router }
