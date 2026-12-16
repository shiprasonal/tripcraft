import { useState, useEffect } from 'react'

function loadChecked(tripId) {
  try {
    const saved = localStorage.getItem(`tripcraft-packed-${tripId}`)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function PackingList({ items, tripId }) {
  const [checked, setChecked] = useState(() => loadChecked(tripId))

  useEffect(() => {
    try {
      localStorage.setItem(`tripcraft-packed-${tripId}`, JSON.stringify(checked))
    } catch {
      // Storage is unavailable, so ticks simply won't be saved.
    }
  }, [checked, tripId])

  const toggleItem = (id) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    )
  }

  const progress = items.length
    ? Math.round((checked.length / items.length) * 100)
    : 0

  return (
    <section className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Packing checklist</h2>
      <p className="text-sm text-slate-500 mb-4">
        {checked.length} of {items.length} packed
      </p>

      <div className="w-full bg-slate-200 rounded-full h-2 mb-5">
        <div
          className="bg-sky-500 h-2 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={checked.includes(item.id)}
                onChange={() => toggleItem(item.id)}
                className="w-5 h-5 accent-sky-600"
              />
              <span
                className={
                  checked.includes(item.id)
                    ? 'line-through text-slate-400'
                    : 'text-slate-700'
                }
              >
                {item.name}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  )
}