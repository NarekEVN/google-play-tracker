import { chromium } from 'playwright'
import type { Browser } from 'playwright'
import fs from 'fs/promises'
import path from 'path'
import { env } from '../config/env'
import type { ScreenshotMetadata } from '../types/screenshot.types'

let browser: Browser | null = null

async function getBrowser(): Promise<Browser> {
  if (!browser || !browser.isConnected()) {
    browser = await chromium.launch({ headless: true })
  }
  return browser
}

export const scraperService = {
  async capture(packageName: string): Promise<{ filePath: string; metadata: ScreenshotMetadata }> {
    const b = await getBrowser()
    const context = await b.newContext({
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    })
    const page = await context.newPage()

    try {
      page.setDefaultTimeout(env.PLAYWRIGHT_TIMEOUT_MS)

      await page.goto(`https://play.google.com/store/apps/details?id=${packageName}&hl=en`, {
        waitUntil: 'networkidle',
      })

      const title = await page.title()

      const ratingEl = page.locator('[aria-label*="Rated"]').first()
      const ratingLabel = await ratingEl.getAttribute('aria-label').catch(() => null)
      const rating = ratingLabel ? parseFloat(ratingLabel.replace(/[^0-9.]/g, '')) : undefined

      const metadata: ScreenshotMetadata = {
        title,
        ...(rating !== undefined && !isNaN(rating) ? { rating } : {}),
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      const dir = path.resolve(env.SCREENSHOT_BASE_PATH, packageName)
      await fs.mkdir(dir, { recursive: true })

      const fileName = `${timestamp}.png`
      const filePath = path.join(packageName, fileName)
      await page.screenshot({ path: path.join(dir, fileName), fullPage: true })

      return { filePath, metadata }
    } finally {
      await context.close()
    }
  },

  async close() {
    if (browser) {
      await browser.close()
      browser = null
    }
  },
}
