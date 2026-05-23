import { appRepository } from '../repositories/app.repository'
import { NotFoundError, ConflictError } from '../types/errors'
import type { CreateAppDto, UpdateAppDto } from '../types/app.types'

export const appService = {
  getAll() {
    return appRepository.findAll()
  },

  async getById(id: string) {
    const app = await appRepository.findById(id)
    if (!app) throw new NotFoundError(`App ${id} not found`)
    return app
  },

  async create(data: CreateAppDto) {
    const existing = await appRepository.findByPackageName(data.packageName)
    if (existing) {
      throw new ConflictError(`App with package name "${data.packageName}" already exists`)
    }
    return appRepository.create(data)
  },

  async update(id: string, data: UpdateAppDto) {
    await appService.getById(id)
    return appRepository.update(id, data)
  },

  async delete(id: string) {
    await appService.getById(id)
    return appRepository.delete(id)
  },
}
