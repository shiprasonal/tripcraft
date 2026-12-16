import { useState } from 'react'

function toLocalDateString(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getMonthName(dateString) {
  if (!dateString) return ''
  return new Date(`${dateString}T00:00:00`).toLocaleString('en-US', { month: 'long' })
}

export default function TripForm({ onSubmit, loading }) {
  const today = toLocalDateString(new Date())

  const [destination, setDestination] = useState('')
  const [startDate, setStartDate] = useState(today)
  const [days, setDays] = useState(3)
  const [budget, setBudget] = useState('medium')

  const month = getMonthName(startDate)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!destination.trim() || !startDate) return
    onSubmit({
      destination: destination.trim(),
      startDate,
      month,
      days: Number(days),
      budget,
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-md p-6 space-y-5 max-w-xl mx-auto"
    >
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Destination
        </label>
        <input
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="e.g. Goa, Manali, Paris"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Start date
        </label>
        <input
          type="date"
          min={today}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
        {month && (
          <p className="mt-1 text-xs text-slate-500">
            Travelling in <span className="font-semibold text-sky-700">{month}</span>
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Number of days
        </label>
        <input
          type="number"
          min="1"
          max="14"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Budget
        </label>
        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          <option value="low">Budget-friendly</option>
          <option value="medium">Mid-range</option>
          <option value="high">Luxury</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-lg transition"
      >
        {loading ? 'Planning your trip...' : 'Plan my trip ✨'}
      </button>
    </form>
  )
}