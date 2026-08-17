import { useEffect, useRef } from 'react'
import { StatusBadge } from './StatusBadge'
import type { Incident } from '../types'

type Props = { incident: Incident | null; onClose: () => void }

export function IncidentDetails({ incident, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!incident) return
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [incident, onClose])

  if (!incident) return null

  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <aside className="details-drawer" role="dialog" aria-modal="true" aria-labelledby="incident-details-title">
        <div className="drawer-header">
          <div>
            <p className="eyebrow">{incident.id}</p>
            <h2 id="incident-details-title">{incident.title}</h2>
          </div>
          <button ref={closeRef} className="icon-button" type="button" onClick={onClose} aria-label="Close incident details">Close</button>
        </div>
        <div className="drawer-content">
          <dl className="details-grid">
            <div><dt>Status</dt><dd><StatusBadge status={incident.status} /></dd></div>
            <div><dt>Priority</dt><dd className={`priority priority-${incident.priority}`}>{incident.priority}</dd></div>
            <div><dt>Customer</dt><dd>{incident.customer}</dd></div>
            <div><dt>Team</dt><dd>{incident.team}</dd></div>
            <div><dt>Assignee</dt><dd>{incident.assignee ?? 'Unassigned'}</dd></div>
            <div><dt>Last updated</dt><dd>{new Date(incident.updatedAt).toLocaleString()}</dd></div>
          </dl>
          <section aria-labelledby="incident-summary-heading">
            <h3 id="incident-summary-heading">Summary</h3>
            <p>{incident.summary}</p>
          </section>
        </div>
      </aside>
    </div>
  )
}
