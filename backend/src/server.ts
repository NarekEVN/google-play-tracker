import app from './app'
import { env } from './config/env'
import { logger } from './config/logger'
import { schedulerService } from './services/scheduler.service'
import { scraperService } from './services/scraper.service'

const log = logger.child({ module: 'server' })

const server = app.listen(env.PORT, () => {
  log.info({ port: env.PORT, env: env.NODE_ENV }, 'Server listening')
  schedulerService.start()
})

const shutdown = async () => {
  log.info('Shutting down gracefully')
  schedulerService.stop()
  await scraperService.close()
  server.close(() => process.exit(0))
}

process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
