import { Router } from 'express'
import { screenshotController } from '../controllers/screenshot.controller'
import { validateQuery } from '../middleware/validate.middleware'
import { screenshotQuerySchema } from '../types/screenshot.types'

const router = Router({ mergeParams: true })

router.get('/', validateQuery(screenshotQuerySchema), screenshotController.getTimeline)

export { router as screenshotRouter }
