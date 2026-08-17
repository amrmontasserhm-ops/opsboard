import type { IncidentFilters, IncidentStatus, Team } from '../types'

const statuses: Array<IncidentStatus | 'all'> = ['all', 'new', 'investigating', 'waiting', 'resolved']
const teams: Array<Team | 'all'> = ['all', 'Payments', 'Identity', 'Messaging', 'Platform']

type Props = {
  filters: IncidentFilters
  onChange: (filters: IncidentFilters) => void
  onReset: () => void
}

export function FilterBar({ filters, onChange, onReset }: Props) {
  const hasFilters = filters.query !== '' || filters.status !== 'all' || filters.team !== 'all'

  return (
    <form className="filter-bar" onSubmit={(event) => event.preventDefault()} aria-label="Filter incidents">
      <label className="field field-search">
        <span>Search</span>
        <input
          value={filters.query}
          onChange={(event) => onChange({ ...filters, query: event.target.value })}
          placeholder="ID, customer, title, assignee"
          type="search"
        />
      </label>
      <label className="field">
        <span>Status</span>
        <select value={filters.status} onChange={(event) => onChange({ ...filters, status: event.target.value as IncidentFilters['status'] })}>
          {statuses.map((status) => <option key={status} value={status}>{status === 'all' ? 'All statuses' : status}</option>)}
        </select>
      </label>
      <label className="field">
        <span>Team</span>
        <select value={filters.team} onChange={(event) => onChange({ ...filters, team: event.target.value as IncidentFilters['team'] })}>
          {teams.map((team) => <option key={team} value={team}>{team === 'all' ? 'All teams' : team}</option>)}
        </select>
      </label>
      <button className="text-button" type="button" onClick={onReset} disabled={!hasFilters}>Reset</button>
    </form>
  )
}
