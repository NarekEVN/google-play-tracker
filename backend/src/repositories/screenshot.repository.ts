import type { Prisma } from '@prisma/client'
import { prisma } from '../config/database'
import type { CreateScreenshotDto, ScreenshotQueryParams } from '../types/screenshot.types'

export const screenshotRepository = {
  create(data: CreateScreenshotDto) {
    return prisma.screenshot.create({
      data: {
        ...data,
        metadata: data.metadata as Prisma.InputJsonValue | undefined,
      },
    })
  },

  async findByAppId(appId: string, params: ScreenshotQueryParams) {
    const page = params.page ?? 1
    const limit = Math.min(params.limit ?? 20, 100)
    const skip = (page - 1) * limit

    const where = {
      appId,
      ...(params.from || params.to
        ? {
            takenAt: {
              ...(params.from ? { gte: new Date(params.from) } : {}),
              ...(params.to ? { lte: new Date(params.to) } : {}),
            },
          }
        : {}),
    }

    const [data, total] = await Promise.all([
      prisma.screenshot.findMany({
        where,
        orderBy: { takenAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.screenshot.count({ where }),
    ])

    return { data, total, page, limit }
  },
}
