import { useEffect, useMemo, useState } from 'react'
import { searchIncidents } from '../data/incidentService'
import type { Incident, IncidentFilters } from '../types'

type SearchResult = {
  key: string
  items: Incident[]
  error: string | null
}

function makeRequestKey(filters: IncidentFilters, refreshKey: number) {
  return `${filters.query}\u0000${filters.status}\u0000${filters.team}\u0000${refreshKey}`
}

export function useIncidentSearch(filters: IncidentFilters, refreshKey = 0) {
  const requestKey = useMemo(() => makeRequestKey(filters, refreshKey), [filters, refreshKey])
  const [result, setResult] = useState<SearchResult>({ key: '', items: [], error: null })

  useEffect(() => {
    searchIncidents(filters)
      .then((nextItems) => setResult({ key: requestKey, items: nextItems, error: null }))
      .catch(() => setResult({ key: requestKey, items: [], error: 'Unable to load the incident queue.' }))
  }, [filters, requestKey])

  return {
    items: result.items,
    isLoading: result.key !== requestKey,
    error: result.key === requestKey ? result.error : null,
  }
}
