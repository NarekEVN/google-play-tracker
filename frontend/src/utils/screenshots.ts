import { formatGroupDate } from './format'
import type { Screenshot } from '../types'

export interface ScreenshotGroup {
  date: string
  items: Screenshot[]
}

export const groupByDate = (screenshots: Screenshot[]): ScreenshotGroup[] => {
  const groups: ScreenshotGroup[] = []
  for (const screenshot of screenshots) {
    const date = formatGroupDate(screenshot.takenAt)
    const last = groups[groups.length - 1]
    if (last?.date === date) {
      last.items.push(screenshot)
    } else {
      groups.push({ date, items: [screenshot] })
    }
  }
  return groups
}
