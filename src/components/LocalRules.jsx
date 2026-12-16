export default function LocalRules({ rules }) {
  if (!rules || rules.length === 0) return null

  return (
    <section className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">
        Local rules &amp; essentials
      </h2>

      <ul className="space-y-4">
        {rules.map((rule, index) => (
          <li key={index} className="border-l-4 border-amber-400 pl-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
              {rule.category}
            </p>
            <p className="text-slate-700">{rule.tip}</p>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs text-slate-400">
        AI-generated guidance. Always verify with official sources before you travel.
      </p>
    </section>
  )
}