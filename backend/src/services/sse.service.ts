import type { Response } from 'express'

interface SseClient {
  res: Response
}

const clients = new Map<string, Set<SseClient>>()

export const sseService = {
  addClient(appId: string, res: Response): () => void {
    if (!clients.has(appId)) clients.set(appId, new Set())
    const client: SseClient = { res }
    clients.get(appId)!.add(client)
    return () => {
      clients.get(appId)?.delete(client)
      if (clients.get(appId)?.size === 0) clients.delete(appId)
    }
  },

  emit(appId: string, event: string, data: unknown = {}): void {
    clients.get(appId)?.forEach(({ res }) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`)
    })
  },
}
