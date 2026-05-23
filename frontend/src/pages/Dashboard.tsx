import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { appsApi } from '../api/apps'
import AppCard from '../components/AppCard'
import ConfirmModal from '../components/ConfirmModal'
import EditAppModal from '../components/EditAppModal'
import type { App } from '../types'

const Dashboard = () => {
  const [apps, setApps] = useState<App[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingApp, setEditingApp] = useState<App | null>(null)
  const [deletingAppId, setDeletingAppId] = useState<string | null>(null)

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await appsApi.list()
        setApps(data)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load apps')
      } finally {
        setLoading(false)
      }
    }
    fetchApps()
  }, [])

  const handleEdit = (app: App) => setEditingApp(app)

  const handleSaveEdit = (updated: App) => {
    setApps((prevApps) => prevApps.map((app) => (app.id === updated.id ? updated : app)))
    setEditingApp(null)
  }

  const handleDeleteConfirm = async () => {
    if (!deletingAppId) return
    await appsApi.delete(deletingAppId)
    setApps((prevApps) => prevApps.filter((app) => app.id !== deletingAppId))
  }

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const updated = await appsApi.update(id, { isActive })
      setApps((prevApps) => prevApps.map((app) => (app.id === id ? updated : app)))
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to update app')
    }
  }

  const active = apps.filter((app) => app.isActive)
  const paused = apps.filter((app) => !app.isActive)

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-[#0b1c30]">Dashboard</h1>
          <p className="text-sm text-[#777587] mt-1">
            Monitoring {active.length} active listing{active.length !== 1 ? 's' : ''} for
            competitive shifts
          </p>
        </div>
        <Link
          to="/apps/new"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
        >
          <span className="text-lg leading-none">+</span>
          Track New App
        </Link>
      </div>

      {loading && (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-20 bg-[#e5eeff] rounded-xl animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
          Failed to load apps: {error}
        </div>
      )}

      {!loading && !error && apps.length === 0 && (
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
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          </div>
          <h3 className="text-[#0b1c30] font-medium mb-1">No apps tracked yet</h3>
          <p className="text-sm text-[#777587] mb-4">
            Add a Google Play app to start monitoring its store listing.
          </p>
          <Link
            to="/apps/new"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Track your first app
          </Link>
        </div>
      )}

      {active.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xs font-semibold text-[#777587] uppercase tracking-wider mb-3">
            Active — {active.length}
          </h2>
          <div className="space-y-3">
            {active.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                onEdit={handleEdit}
                onDelete={setDeletingAppId}
                onToggleActive={handleToggleActive}
              />
            ))}
          </div>
        </section>
      )}

      {paused.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold text-[#777587] uppercase tracking-wider mb-3">
            Paused — {paused.length}
          </h2>
          <div className="space-y-3">
            {paused.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                onEdit={handleEdit}
                onDelete={setDeletingAppId}
                onToggleActive={handleToggleActive}
              />
            ))}
          </div>
        </section>
      )}

      {editingApp && (
        <EditAppModal
          app={editingApp}
          onSave={handleSaveEdit}
          onClose={() => setEditingApp(null)}
        />
      )}

      {deletingAppId && (
        <ConfirmModal
          title="Remove app"
          message="This will permanently delete the app and all its screenshots. This cannot be undone."
          confirmLabel="Remove"
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingAppId(null)}
        />
      )}
    </div>
  )
}

export default Dashboard
