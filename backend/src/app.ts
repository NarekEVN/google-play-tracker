import express from 'express'
import path from 'path'
import { router } from './routes'
import { errorMiddleware } from './middleware/error.middleware'
import { env } from './config/env'

const app = express()

app.use(express.json())
app.use('/screenshots', express.static(path.resolve(env.SCREENSHOT_BASE_PATH)))
app.use('/api/v1', router)
app.use(errorMiddleware)

export default app
