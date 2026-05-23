import { prisma } from '../config/database'
import type { CreateAppDto, UpdateAppDto } from '../types/app.types'

export const appRepository = {
  findAll() {
    return prisma.app.findMany({ orderBy: { createdAt: 'desc' } })
  },

  findById(id: string) {
    return prisma.app.findUnique({ where: { id } })
  },

  findByPackageName(packageName: string) {
    return prisma.app.findUnique({ where: { packageName } })
  },

  findAllActive() {
    return prisma.app.findMany({ where: { isActive: true } })
  },

  create(data: CreateAppDto) {
    return prisma.app.create({ data })
  },

  update(id: string, data: UpdateAppDto) {
    return prisma.app.update({ where: { id }, data })
  },

  delete(id: string) {
    return prisma.app.delete({ where: { id } })
  },
}
