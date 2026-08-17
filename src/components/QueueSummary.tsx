import type { Incident } from '../types'

export function QueueSummary({ incidents }: { incidents: Incident[] }) {
  const critical = incidents.filter((incident) => incident.priority === 'critical').length
  const unassigned = incidents.filter((incident) => incident.assignee === null).length
  const unresolved = incidents.filter((incident) => incident.status !== 'resolved').length

  return (
    <div className="queue-summary" aria-label="Visible queue summary">
      <span><strong>{unresolved}</strong> unresolved</span>
      <span><strong>{critical}</strong> critical</span>
      <span><strong>{unassigned}</strong> unassigned</span>
    </div>
  )
}
