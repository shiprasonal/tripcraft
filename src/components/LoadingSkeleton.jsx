export default function LoadingSkeleton() {
  return (
    <section className="max-w-xl mx-auto space-y-6" aria-label="Loading trip plan">
      <div className="h-7 w-2/3 bg-slate-200 rounded animate-pulse" />

      {[1, 2].map((card) => (
        <div key={card} className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div className="h-5 w-1/2 bg-slate-200 rounded animate-pulse" />
          <div className="space-y-3">
            <div className="h-4 w-full bg-slate-100 rounded animate-pulse" />
            <div className="h-4 w-5/6 bg-slate-100 rounded animate-pulse" />
            <div className="h-4 w-2/3 bg-slate-100 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </section>
  )
}