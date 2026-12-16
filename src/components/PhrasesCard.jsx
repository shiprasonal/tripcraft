export default function PhrasesCard({ phrases }) {
  if (!phrases || !phrases.items || phrases.items.length === 0) return null

  return (
    <section className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-1">Useful local phrases</h2>
      <p className="text-sm text-slate-500 mb-5">Language: {phrases.language}</p>

      <ul className="divide-y divide-slate-100">
        {phrases.items.map((item, index) => (
          <li key={index} className="py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {item.english}
            </p>
            <p className="text-lg font-semibold text-slate-800">{item.local}</p>
            <p className="text-sm text-sky-700">Say it like: {item.pronunciation}</p>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-xs text-slate-400">
        AI-generated. Pronunciation is approximate, so locals are happy to help if you ask.
      </p>
    </section>
  )
}