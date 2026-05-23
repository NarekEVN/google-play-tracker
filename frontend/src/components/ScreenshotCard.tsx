import { formatTimestamp } from '../utils/format'
import type { Screenshot } from '../types'

interface IScreenshotCardProps {
  screenshot: Screenshot
}

const ScreenshotCard = ({ screenshot }: IScreenshotCardProps) => (
  <div className="bg-white rounded-xl border border-[#e5eeff] overflow-hidden hover:border-indigo-300 transition-colors">
    <a href={screenshot.fileUrl} target="_blank" rel="noopener noreferrer">
      <div className="aspect-[9/16] bg-[#f8f9ff] overflow-hidden">
        <img
          src={screenshot.fileUrl}
          alt={`Screenshot ${formatTimestamp(screenshot.takenAt)}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </a>
    <div className="p-3">
      <p className="text-xs font-medium text-[#0b1c30]">{formatTimestamp(screenshot.takenAt)}</p>
      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
        <span
          className={`text-xs px-1.5 py-0.5 rounded font-medium ${
            screenshot.triggerType === 'manual'
              ? 'bg-indigo-50 text-indigo-600'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {screenshot.triggerType}
        </span>
        {screenshot.metadata?.rating != null && (
          <span className="text-xs text-[#777587]">★ {screenshot.metadata.rating}</span>
        )}
        {screenshot.metadata?.reviews != null && (
          <span className="text-xs text-[#777587]">
            {screenshot.metadata.reviews.toLocaleString()} reviews
          </span>
        )}
      </div>
    </div>
  </div>
)

export default ScreenshotCard
