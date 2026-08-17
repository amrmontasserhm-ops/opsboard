import { useEffect, useState } from 'react'
import { searchIncidents } from '../data/incidentService'
import type { Incident, IncidentFilters } from '../types'

export function useIncidentSearch(filters: IncidentFilters, refreshKey = 0) {
  const [items, setItems] = useState<Incident[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setIsLoading(true)
    setItems([])
    setError(null)

    searchIncidents(filters)
      .then((nextItems) => setItems(nextItems))
      .catch(() => setError('Unable to load the incident queue.'))
      .finally(() => setIsLoading(false))
  }, [filters, refreshKey])

  return { items, isLoading, error }
}
