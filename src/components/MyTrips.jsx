export default function MyTrips({ trips, activeId, onSelect }) {
  if (trips.length < 2) return null

  return (
    <section className="no-print max-w-xl mx-auto">
      <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
        My trips
      </h2>

      <div className="flex flex-wrap gap-2">
        {trips.map((trip) => (
          <button
            key={trip.id}
            onClick={() => onSelect(trip.id)}
            className={
              trip.id === activeId
                ? 'bg-sky-600 text-white text-sm font-medium px-4 py-2 rounded-full'
                : 'bg-white text-slate-700 text-sm font-medium px-4 py-2 rounded-full border border-slate-300 hover:bg-slate-100'
            }
          >
            {trip.destination} · {trip.days.length}d
          </button>
        ))}
      </div>
    </section>
  )
}