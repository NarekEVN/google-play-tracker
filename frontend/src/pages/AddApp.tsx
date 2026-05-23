import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { appsApi } from '../api/apps'
import { extractPackageName } from '../utils/playStore'

const AddApp = () => {
  const navigate = useNavigate()
  const [input, setInput] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [notes, setNotes] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const packageName = extractPackageName(input)
    if (!packageName) {
      setError('Enter a valid Play Store URL or package name')
      return
    }
    setSubmitting(true)
    try {
      const app = await appsApi.create({
        packageName,
        displayName: displayName.trim(),
        notes: notes.trim() || undefined,
      })
      navigate(`/apps/${app.id}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to add app')
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-lg">
      <div className="mb-8">
        <Link
          to="/"
          className="text-sm text-[#777587] hover:text-indigo-600 flex items-center gap-1 mb-4 transition-colors"
        >
          ← Back to Dashboard
        </Link>
        <h1 className="text-2xl font-semibold text-[#0b1c30]">Track New App</h1>
        <p className="text-sm text-[#777587] mt-1">
          Paste a Google Play Store URL or enter a package name directly.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-[#e5eeff] p-6 space-y-5"
      >
        <div>
          <label className="block text-sm font-medium text-[#0b1c30] mb-1.5">
            Play Store URL or Package Name
          </label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="https://play.google.com/store/apps/details?id=com.example.app"
            className="w-full bg-[#f8f9ff] border border-[#c7c4d8] rounded-lg px-3 py-2.5 text-sm text-[#0b1c30] placeholder-[#777587] focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            required
          />
          <p className="text-xs text-[#777587] mt-1">
            e.g.{' '}
            <code className="bg-[#f8f9ff] px-1 rounded">com.activision.callofduty.shooter</code>
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0b1c30] mb-1.5">
            Display Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Call of Duty: Mobile"
            className="w-full bg-[#f8f9ff] border border-[#c7c4d8] rounded-lg px-3 py-2.5 text-sm text-[#0b1c30] placeholder-[#777587] focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-[#0b1c30] mb-1.5">
            Notes <span className="text-[#777587] font-normal">(optional)</span>
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Main competitor, focus on seasonal updates"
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
            {submitting ? 'Adding…' : 'Start Tracking'}
          </button>
          <Link
            to="/"
            className="px-4 py-2.5 text-sm font-medium text-[#464555] bg-[#f8f9ff] hover:bg-[#e5eeff] border border-[#c7c4d8] rounded-lg transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}

export default AddApp
