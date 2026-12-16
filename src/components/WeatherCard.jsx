const ICONS = {
  hot: '🔥',
  warm: '☀️',
  mild: '🌤️',
  cool: '🌥️',
  cold: '🧥',
  rainy: '🌧️',
  snowy: '❄️',
}

export default function WeatherCard({ weather, month }) {
  if (!weather) return null

  const icon = ICONS[weather.condition] || '🌍'

  return (
    <section className="max-w-xl mx-auto bg-gradient-to-r from-sky-500 to-indigo-500 text-white rounded-2xl shadow-md p-6 flex items-center gap-4">
      <span className="text-5xl" aria-hidden="true">{icon}</span>
      <div>
        <p className="text-xs uppercase tracking-wide text-sky-100">
          Expected weather in {month}
        </p>
        <p className="text-xl font-bold">{weather.temperature}</p>
        <p className="text-sm text-sky-50">{weather.summary}</p>
      </div>
    </section>
  )
}