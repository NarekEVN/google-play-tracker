import { useState, useEffect } from 'react'
import { appsApi } from '../api/apps'
import type { App } from '../types'

interface IEditAppModalProps {
  app: App
  onSave: (updated: App) => void
  onClose: () => void
}

const EditAppModal = ({ app, onSave, onClose }: IEditAppModalProps) => {
  const [displayName, setDisplayName] = useState(app.displayName)
  const [notes, setNotes] = useState(app.notes ?? '')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const updated = await appsApi.update(app.id, {
        displayName: displayName.trim(),
        notes: notes.trim() || undefined,
      })
      onSave(updated)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save changes')
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl border border-[#e5eeff] p-6 w-full max-w-md mx-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-[#0b1c30]">Edit App</h2>
          <button
            onClick={onClose}
            className="text-[#777587] hover:text-[#0b1c30] transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <p className="text-xs font-mono text-[#777587] -mt-3 mb-5">{app.packageName}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#0b1c30] mb-1.5">
              Display Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full bg-[#f8f9ff] border border-[#c7c4d8] rounded-lg px-3 py-2.5 text-sm text-[#0b1c30] placeholder-[#777587] focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
              required
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0b1c30] mb-1.5">
              Notes <span className="text-[#777587] font-normal">(optional)</span>
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full bg-[#f8f9ff] border border-[#c7c4d8] rounded-lg px-3 py-2.5 text-sm text-[#0b1c30] placeholder-[#777587] focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors"
            >
              {submitting ? 'Saving…' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-[#464555] bg-[#f8f9ff] hover:bg-[#e5eeff] border border-[#c7c4d8] rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditAppModal
