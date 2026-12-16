import { useState } from 'react'
import { buildTripText } from '../utils/tripText'

export default function ShareBar({ trip, onClear }) {
  const [copied, setCopied] = useState(false)
  const [copyFailed, setCopyFailed] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildTripText(trip))
      setCopyFailed(false)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopyFailed(true)
    }
  }

  return (
    <div className="no-print max-w-xl mx-auto flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          {copied ? 'Copied ✓' : 'Copy trip'}
        </button>
        <button
          onClick={() => window.print()}
          className="bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium px-4 py-2 rounded-lg border border-slate-300 transition"
        >
          Print / Save as PDF
        </button>
      </div>

      <button
        onClick={onClear}
        className="text-sm text-slate-500 hover:text-red-600 underline"
      >
        Delete trip
      </button>

      {copyFailed && (
        <p className="w-full text-sm text-red-600">
          Could not copy automatically. Please try the Print option instead.
        </p>
      )}
    </div>
  )
}