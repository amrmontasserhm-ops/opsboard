import type { IncidentStatus } from '../types'

const labels: Record<IncidentStatus, string> = {
  new: 'New',
  investigating: 'Investigating',
  waiting: 'Waiting',
  resolved: 'Resolved',
}

export function StatusBadge({ status }: { status: IncidentStatus }) {
  return <span className={`status-badge status-${status}`}>{labels[status]}</span>
}
