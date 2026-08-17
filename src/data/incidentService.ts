import { incidents } from './incidents'
import { filterIncidents } from '../lib/filterIncidents'
import type { Incident, IncidentFilters } from '../types'

function simulatedDelay(filters: IncidentFilters) {
  const base = 120
  if (filters.query.toLowerCase().includes('card')) return 420
  if (filters.query.toLowerCase().includes('login')) return 180
  return base + filters.query.length * 25
}

export async function searchIncidents(filters: IncidentFilters): Promise<Incident[]> {
  await new Promise((resolve) => window.setTimeout(resolve, simulatedDelay(filters)))
  return filterIncidents(incidents, filters)
}

export async function assignIncidents(ids: string[], assignee: string): Promise<void> {
  await new Promise((resolve) => window.setTimeout(resolve, 160))
  for (const incident of incidents) {
    if (ids.includes(incident.id)) incident.assignee = assignee
  }
}
