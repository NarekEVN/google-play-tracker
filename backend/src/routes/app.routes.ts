import { Router } from 'express'
import { appController } from '../controllers/app.controller'
import { eventsController } from '../controllers/events.controller'
import { validate } from '../middleware/validate.middleware'
import { createAppSchema, updateAppSchema } from '../types/app.types'

const router = Router()

router.get('/', appController.getAll)
router.post('/', validate(createAppSchema), appController.create)
router.get('/:id', appController.getById)
router.patch('/:id', validate(updateAppSchema), appController.update)
router.delete('/:id', appController.delete)
router.get('/:id/events', eventsController.subscribe)

export { router as appRouter }
