import type { Request, Response, NextFunction } from 'express'
import { appService } from '../services/app.service'

export const appController = {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const apps = await appService.getAll()
      res.json({ data: apps })
    } catch (err) {
      next(err)
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const app = await appService.getById(req.params.id)
      res.json({ data: app })
    } catch (err) {
      next(err)
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const app = await appService.create(req.body)
      res.status(201).json({ data: app })
    } catch (err) {
      next(err)
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const app = await appService.update(req.params.id, req.body)
      res.json({ data: app })
    } catch (err) {
      next(err)
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await appService.delete(req.params.id)
      res.status(204).send()
    } catch (err) {
      next(err)
    }
  },
}
