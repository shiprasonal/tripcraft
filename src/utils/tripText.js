export function buildTripText(trip) {
  const lines = []

  lines.push(`TRIP TO ${trip.destination.toUpperCase()}`)
  if (trip.month) lines.push(`Month: ${trip.month}`)
  if (trip.weather) {
    lines.push(`Weather: ${trip.weather.temperature}. ${trip.weather.summary}`)
  }

  lines.push('')
  lines.push('ITINERARY')
  trip.days.forEach((day) => {
    lines.push(`Day ${day.day}: ${day.title}`)
    day.activities.forEach((item) => {
      lines.push(`  ${item.time} - ${item.name} (${item.note})`)
    })
  })

  if (trip.budgetEstimate?.items) {
    const total = trip.budgetEstimate.items.reduce(
      (sum, item) => sum + (Number(item.amount) || 0),
      0
    )
    lines.push('')
    lines.push(`ESTIMATED BUDGET: ${total.toLocaleString('en-IN')} ${trip.budgetEstimate.currency}`)
    trip.budgetEstimate.items.forEach((item) => {
      lines.push(`  ${item.category}: ${Number(item.amount).toLocaleString('en-IN')}`)
    })
  }

  if (trip.packingList?.length) {
    lines.push('')
    lines.push('PACKING LIST')
    trip.packingList.forEach((item) => lines.push(`  [ ] ${item.name}`))
  }

  if (trip.localRules?.length) {
    lines.push('')
    lines.push('LOCAL RULES AND ESSENTIALS')
    trip.localRules.forEach((rule) => lines.push(`  ${rule.category}: ${rule.tip}`))
  }

  if (trip.phrases?.items?.length) {
    lines.push('')
    lines.push(`USEFUL PHRASES (${trip.phrases.language})`)
    trip.phrases.items.forEach((item) => {
      lines.push(`  ${item.english}: ${item.local} (${item.pronunciation})`)
    })
  }

  lines.push('')
  lines.push('Planned with TripCraft. AI-generated, so please verify details before you travel.')

  return lines.join('\n')
}