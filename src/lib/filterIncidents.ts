import type { Incident, IncidentFilters } from '../types'

export function filterIncidents(items: Incident[], filters: IncidentFilters) {
  const query = filters.query.trim().toLocaleLowerCase()

  return items.filter((incident) => {
    const matchesQuery = query.length === 0 || [incident.id, incident.title, incident.customer, incident.assignee ?? '']
      .some((value) => value.toLocaleLowerCase().includes(query))
    const matchesStatus = filters.status === 'all' || incident.status === filters.status
    const matchesTeam = filters.team === 'all' || incident.team === filters.team
    return matchesQuery && matchesStatus && matchesTeam
  })
}
