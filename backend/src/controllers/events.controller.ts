import type { Request, Response } from 'express'
import { sseService } from '../services/sse.service'

const HEARTBEAT_INTERVAL_MS = 30_000

export const eventsController = {
  subscribe(req: Request, res: Response) {
    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')
    res.flushHeaders()

    res.write('event: connected\ndata: {}\n\n')

    const removeClient = sseService.addClient(req.params.id, res)

    const heartbeat = setInterval(() => {
      res.write('event: heartbeat\ndata: {}\n\n')
    }, HEARTBEAT_INTERVAL_MS)

    req.on('close', () => {
      clearInterval(heartbeat)
      removeClient()
    })
  },
}
