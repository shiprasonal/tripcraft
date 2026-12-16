export default function BudgetCard({ budget }) {
  if (!budget || !budget.items || budget.items.length === 0) return null

  const items = budget.items.map((item) => ({
    category: item.category,
    amount: Number(item.amount) || 0,
  }))

  const total = items.reduce((sum, item) => sum + item.amount, 0)
  const symbol = budget.currency === 'INR' ? '₹' : `${budget.currency} `
  const format = (value) => `${symbol}${value.toLocaleString('en-IN')}`

  return (
    <section className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-1">Estimated budget</h2>
      <p className="text-3xl font-bold text-sky-700 mb-5">{format(total)}</p>

      <ul className="space-y-4">
        {items.map((item) => {
          const percent = total ? Math.round((item.amount / total) * 100) : 0
          return (
            <li key={item.category}>
              <div className="flex justify-between text-sm text-slate-700 mb-1">
                <span>{item.category}</span>
                <span className="font-medium">{format(item.amount)}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div
                  className="bg-sky-500 h-2 rounded-full"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-5 text-xs text-slate-400">
        {budget.note} Travel to and from the destination is not included.
      </p>
    </section>
  )
}