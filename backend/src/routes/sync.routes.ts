import { Router } from 'express'
import { syncController } from '../controllers/sync.controller'

const router = Router({ mergeParams: true })

router.post('/', syncController.syncOne)

export { router as syncRouter }
