export default function Timeline({ trip }) {
  return (
    <section className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Your trip to {trip.destination}
      </h2>

      <div className="space-y-8">
        {trip.days.map((day) => (
          <div key={day.day} className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-sky-700 mb-4">
              Day {day.day}: {day.title}
            </h3>

            <ol className="relative border-l-2 border-sky-200 ml-2 space-y-5">
              {day.activities.map((item, index) => (
                <li key={index} className="ml-5">
                  <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-sky-500" />
                  <p className="text-xs font-medium text-slate-500">{item.time}</p>
                  <p className="font-semibold text-slate-800">{item.name}</p>
                  <p className="text-sm text-slate-600">{item.note}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  )
}