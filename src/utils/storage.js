const TRIPS_KEY = 'tripcraft-trips'
const OLD_TRIP_KEY = 'tripcraft-last-trip'

export const MAX_TRIPS = 10

export function loadTrips() {
  try {
    const saved = localStorage.getItem(TRIPS_KEY)
    if (saved) return JSON.parse(saved)

    // Move the single trip saved by an older version into the new list.
    const oldTrip = localStorage.getItem(OLD_TRIP_KEY)
    return oldTrip ? [JSON.parse(oldTrip)] : []
  } catch {
    return []
  }
}

export function saveTrips(trips) {
  try {
    localStorage.setItem(TRIPS_KEY, JSON.stringify(trips))
  } catch {
    // Storage is unavailable, so trips simply won't be saved.
  }
}

export function removePackedState(tripId) {
  try {
    localStorage.removeItem(`tripcraft-packed-${tripId}`)
  } catch {
    // Nothing to clean up if storage is unavailable.
  }
}