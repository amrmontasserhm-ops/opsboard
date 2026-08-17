import type { RefObject } from 'react'
import { StatusBadge } from './StatusBadge'
import type { Incident } from '../types'

type Props = {
  incidents: Incident[]
  selectedIds: Set<string>
  onToggle: (id: string) => void
  onToggleVisible: (ids: string[], selected: boolean) => void
  onOpen: (incident: Incident, trigger: HTMLButtonElement) => void
  lastTriggerRef: RefObject<HTMLButtonElement | null>
}

export function IncidentTable({ incidents, selectedIds, onToggle, onToggleVisible, onOpen, lastTriggerRef }: Props) {
  const visibleIds = incidents.map((incident) => incident.id)
  const allVisibleSelected = visibleIds.length > 0 && visibleIds.every((id) => selectedIds.has(id))
  const someVisibleSelected = visibleIds.some((id) => selectedIds.has(id))

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th className="checkbox-cell">
              <input
                aria-label="Select all visible incidents"
                type="checkbox"
                checked={allVisibleSelected}
                ref={(input) => { if (input) input.indeterminate = !allVisibleSelected && someVisibleSelected }}
                onChange={(event) => onToggleVisible(visibleIds, event.target.checked)}
              />
            </th>
            <th>Incident</th><th>Customer</th><th>Status</th><th>Priority</th><th>Team</th><th>Assignee</th><th><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {incidents.map((incident) => (
            <tr key={incident.id} data-selected={selectedIds.has(incident.id) || undefined}>
              <td className="checkbox-cell">
                <input aria-label={`Select ${incident.id}`} type="checkbox" checked={selectedIds.has(incident.id)} onChange={() => onToggle(incident.id)} />
              </td>
              <td><strong>{incident.id}</strong><span className="incident-title">{incident.title}</span></td>
              <td>{incident.customer}</td>
              <td><StatusBadge status={incident.status} /></td>
              <td><span className={`priority priority-${incident.priority}`}>{incident.priority}</span></td>
              <td>{incident.team}</td>
              <td>{incident.assignee ?? <span className="muted">Unassigned</span>}</td>
              <td>
                <button
                  className="icon-button"
                  type="button"
                  aria-label={`Open details for ${incident.id}`}
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget
                    onOpen(incident, event.currentTarget)
                  }}
                >View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
