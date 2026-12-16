const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function fetchTripPlan({ destination, startDate, month, days, budget }) {
  const response = await fetch(`${API_URL}/api/plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ destination, startDate, month, days, budget }),
  })

  if (!response.ok) {
    throw new Error('The AI is busy right now. Please try again in a few seconds.')
  }

  return response.json()
}