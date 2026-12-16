import { useState, useEffect } from 'react'
import Header from './components/Header'
import TripForm from './components/TripForm'
import MyTrips from './components/MyTrips'
import ShareBar from './components/ShareBar'
import WeatherCard from './components/WeatherCard'
import Timeline from './components/Timeline'
import BudgetCard from './components/BudgetCard'
import PackingList from './components/PackingList'
import LocalRules from './components/LocalRules'
import PhrasesCard from './components/PhrasesCard'
import LoadingSkeleton from './components/LoadingSkeleton'
import { fetchTripPlan } from './utils/api'
import { loadTrips, saveTrips, removePackedState, MAX_TRIPS } from './utils/storage'

export default function App() {
  const [trips, setTrips] = useState(loadTrips)
  const [activeId, setActiveId] = useState(() => loadTrips()[0]?.id ?? null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const trip = trips.find((item) => item.id === activeId) || null

  useEffect(() => {
    saveTrips(trips)
  }, [trips])

  const handlePlanTrip = async (input) => {
    setLoading(true)
    setError('')
    try {
      const plan = await fetchTripPlan(input)
      const newTrip = {
        ...plan,
        month: input.month,
        startDate: input.startDate,
        id: Date.now(),
      }
      setTrips((prev) => [newTrip, ...prev].slice(0, MAX_TRIPS))
      setActiveId(newTrip.id)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteTrip = () => {
    const remaining = trips.filter((item) => item.id !== activeId)
    removePackedState(activeId)
    setTrips(remaining)
    setActiveId(remaining[0]?.id ?? null)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="no-print">
        <Header />
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div className="no-print">
          <TripForm onSubmit={handlePlanTrip} loading={loading} />
        </div>

        {error && (
          <p className="no-print max-w-xl mx-auto bg-red-50 text-red-700 rounded-lg px-4 py-3 text-sm">
            {error}
          </p>
        )}

        {loading && <LoadingSkeleton />}

        {!loading && (
          <MyTrips trips={trips} activeId={activeId} onSelect={setActiveId} />
        )}

        {!loading && !trip && !error && (
          <div className="max-w-xl mx-auto text-center text-slate-500 py-10">
            <p className="text-5xl mb-3">🧳</p>
            <p className="font-medium text-slate-700">No trip planned yet</p>
            <p className="text-sm mt-1">
              Enter a destination above and let AI build your itinerary.
            </p>
          </div>
        )}

        {!loading && trip && (
          <>
            <ShareBar trip={trip} onClear={handleDeleteTrip} />
            <WeatherCard weather={trip.weather} month={trip.month} />
            <Timeline trip={trip} />
            <BudgetCard budget={trip.budgetEstimate} />
            <PackingList key={trip.id} items={trip.packingList} tripId={trip.id} />
            <LocalRules rules={trip.localRules} />
            <PhrasesCard phrases={trip.phrases} />
          </>
        )}
      </main>

      <footer className="no-print text-center text-xs text-slate-400 py-6">
        Built with React, Tailwind CSS and Gemini AI
      </footer>
    </div>
  )
}