import { useState, useEffect, useCallback, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { appsApi } from '../api/apps'
import { screenshotsApi } from '../api/screenshots'
import ScreenshotCard from '../components/ScreenshotCard'
import { useAppEvents } from '../hooks/useAppEvents'
import { groupByDate } from '../utils/screenshots'
import { buildPlayStoreUrl } from '../utils/playStore'
import type { App, Screenshot } from '../types'

const LIMIT = 20

const Timeline = () => {
  const { id } = useParams<{ id: string }>()
  const [app, setApp] = useState<App | null>(null)
  const [screenshots, setScreenshots] = useState<Screenshot[]>([])
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const fetchApp = async () => {
      try {
        const data = await appsApi.get(id)
        setApp(data)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load app')
      }
    }
    fetchApp()
  }, [id])

  const loadScreenshots = useCallback(
    async (pageNumber: number) => {
      if (!id) return
      setLoading(true)
      try {
        const res = await screenshotsApi.list(id, { page: pageNumber, limit: LIMIT })
        setScreenshots((prev) => (pageNumber === 1 ? res.data : [...prev, ...res.data]))
        setTotal(res.pagination.total)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load screenshots')
      } finally {
        setLoading(false)
      }
    },
    [id],
  )

  useEffect(() => {
    loadScreenshots(1)
  }, [loadScreenshots])

  const syncTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (syncTimeoutRef.current) clearTimeout(syncTimeoutRef.current)
    }
  }, [])

  useAppEvents(id, () => {
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current)
      syncTimeoutRef.current = null
    }
    setSyncing(false)
    loadScreenshots(1)
  })

  const handleSync = async () => {
    if (!id) return
    setSyncing(true)
    try {
      await screenshotsApi.syncOne(id)
      syncTimeoutRef.current = setTimeout(() => setSyncing(false), 120_000)
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Sync failed')
      setSyncing(false)
    }
  }

  const loadMore = () => {
    const next = page + 1
    setPage(next)
    loadScreenshots(next)
  }

  const hasMore = screenshots.length < total
  const groups = groupByDate(screenshots)

  return (
    <div>
      <div className="mb-8">
        <Link
          to="/"
          className="text-sm text-[#777587] hover:text-indigo-600 flex items-center gap-1 mb-4 transition-colors"
        >
          ← Back to Dashboard
        </Link>

        {app ? (
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-[#0b1c30]">{app.displayName}</h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-sm font-mono text-[#777587]">{app.packageName}</p>
                <a
                  href={buildPlayStoreUrl(app.packageName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#777587] hover:text-indigo-600 transition-colors flex-shrink-0"
                  aria-label="View on Google Play"
                >
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
              {app.notes && <p className="text-sm text-[#464555] mt-1">{app.notes}</p>}
            </div>
            <div className="flex items-center gap-3 sm:flex-shrink-0">
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  app.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {app.isActive ? 'Active' : 'Paused'}
              </span>
              <button
                onClick={handleSync}
                disabled={syncing}
                className={`flex items-center gap-2 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors ${
                  syncing ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                <svg
                  className={`w-4 h-4 flex-shrink-0 ${syncing ? 'animate-spin' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                {syncing ? 'Syncing…' : 'Manual Sync'}
              </button>
            </div>
          </div>
        ) : (
          !error && <div className="h-10 bg-[#e5eeff] rounded-lg animate-pulse w-48" />
        )}
      </div>

      {!loading && (
        <p className="text-sm text-[#777587] mb-6">
          {total} screenshot{total !== 1 ? 's' : ''}
        </p>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
          {error}
        </div>
      )}

      {!loading && screenshots.length === 0 && !error && (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-indigo-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-[#0b1c30] font-medium mb-1">No screenshots yet</h3>
          <p className="text-sm text-[#777587]">
            Click Manual Sync to capture the first screenshot.
          </p>
        </div>
      )}

      {groups.map((group) => (
        <section key={group.date} className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold text-[#777587] uppercase tracking-wider whitespace-nowrap">
              {group.date}
            </span>
            <div className="flex-1 h-px bg-[#e5eeff]" />
            <span className="text-xs text-[#777587]">{group.items.length}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {group.items.map((screenshot) => (
              <ScreenshotCard key={screenshot.id} screenshot={screenshot} />
            ))}
          </div>
        </section>
      ))}

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="bg-[#e5eeff] rounded-xl aspect-[9/16] animate-pulse" />
          ))}
        </div>
      )}

      {hasMore && !loading && (
        <div className="flex justify-center mt-8">
          <button
            onClick={loadMore}
            className="px-6 py-2.5 text-sm font-medium text-indigo-600 bg-white hover:bg-indigo-50 border border-indigo-200 rounded-lg transition-colors"
          >
            Load older screenshots
          </button>
        </div>
      )}
    </div>
  )
}

export default Timeline
