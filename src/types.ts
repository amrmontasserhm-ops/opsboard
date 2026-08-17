export type IncidentStatus = 'new' | 'investigating' | 'waiting' | 'resolved'
export type IncidentPriority = 'critical' | 'high' | 'medium' | 'low'
export type Team = 'Payments' | 'Identity' | 'Messaging' | 'Platform'

export type Incident = {
  id: string
  title: string
  customer: string
  status: IncidentStatus
  priority: IncidentPriority
  team: Team
  assignee: string | null
  updatedAt: string
  summary: string
}

export type IncidentFilters = {
  query: string
  status: IncidentStatus | 'all'
  team: Team | 'all'
}

export const defaultFilters: IncidentFilters = {
  query: '',
  status: 'all',
  team: 'all',
}
