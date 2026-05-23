import { Link } from 'react-router-dom'
import { formatDate } from '../utils/format'
import type { App } from '../types'

interface IAppCardProps {
  app: App
  onEdit: (app: App) => void
  onDelete: (id: string) => void
  onToggleActive: (id: string, isActive: boolean) => void
}

const AppCard = ({ app, onEdit, onDelete, onToggleActive }: IAppCardProps) => {
  const initials = app.displayName.slice(0, 2).toUpperCase()

  return (
    <div className="bg-white rounded-xl border border-[#e5eeff] hover:border-indigo-300 transition-colors p-4">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
          <span className="text-indigo-600 font-semibold text-sm">{initials}</span>
        </div>

        <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Link
                to={`/apps/${app.id}`}
                className="font-semibold text-[#0b1c30] hover:text-indigo-600 transition-colors truncate"
              >
                {app.displayName}
              </Link>
              <span
                className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${
                  app.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                }`}
              >
                {app.isActive ? 'Active' : 'Paused'}
              </span>
            </div>
            <p className="text-sm text-[#777587] font-mono truncate">{app.packageName}</p>
            {app.notes && <p className="text-sm text-[#464555] mt-1 truncate">{app.notes}</p>}
            <p className="text-xs text-[#777587] mt-2">Updated {formatDate(app.updatedAt)}</p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => onEdit(app)}
              className="text-xs px-2.5 py-1 rounded-lg border border-[#c7c4d8] text-[#464555] hover:bg-[#f8f9ff] transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => onToggleActive(app.id, !app.isActive)}
              className="text-xs px-2.5 py-1 rounded-lg border border-[#c7c4d8] text-[#464555] hover:bg-[#f8f9ff] transition-colors"
            >
              {app.isActive ? 'Pause' : 'Activate'}
            </button>
            <button
              onClick={() => onDelete(app.id)}
              className="text-xs px-2.5 py-1 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AppCard
