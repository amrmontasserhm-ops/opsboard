import { useCallback, useRef, useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { BulkToolbar } from './components/BulkToolbar'
import { EmptyState } from './components/EmptyState'
import { FilterBar } from './components/FilterBar'
import { IncidentDetails } from './components/IncidentDetails'
import { IncidentTable } from './components/IncidentTable'
import { QueueStatus } from './components/QueueStatus'
import { QueueSummary } from './components/QueueSummary'
import { assignIncidents } from './data/incidentService'
import { useIncidentSearch } from './hooks/useIncidentSearch'
import { useSelection } from './hooks/useSelection'
import { defaultFilters, type Incident, type IncidentFilters } from './types'

export function App() {
  const [filters, setFilters] = useState<IncidentFilters>(defaultFilters)
  const [activeIncident, setActiveIncident] = useState<Incident | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)
  const [isAssigning, setIsAssigning] = useState(false)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const { items, isLoading, error } = useIncidentSearch(filters, refreshKey)
  const selection = useSelection()

  const resetFilters = useCallback(() => setFilters(defaultFilters), [])
  const closeDetails = useCallback(() => {
    setActiveIncident(null)
    window.setTimeout(() => lastTriggerRef.current?.focus(), 0)
  }, [])

  const handleAssign = useCallback(async (assignee: string) => {
    setIsAssigning(true)
    try {
      await assignIncidents([...selection.selectedIds], assignee)
      selection.clear()
      setRefreshKey((value) => value + 1)
    } finally {
      setIsAssigning(false)
    }
  }, [selection])

  return (
    <main className="app-shell">
      <AppHeader />
      <section className="workspace" aria-label="Incident workspace" aria-busy={isLoading}>
        <FilterBar filters={filters} onChange={setFilters} onReset={resetFilters} />
        <div className="queue-command-row">
          <QueueStatus isLoading={isLoading} error={error} count={items.length} />
          <button className="text-button" type="button" onClick={() => setRefreshKey((value) => value + 1)} disabled={isLoading}>Refresh</button>
        </div>
        {!isLoading && !error && <QueueSummary incidents={items} />}
        <BulkToolbar selectedCount={selection.selectedIds.size} onAssign={handleAssign} onClear={selection.clear} isBusy={isAssigning} />
        {!isLoading && !error && items.length === 0 ? (
          <EmptyState onReset={resetFilters} />
        ) : (
          <IncidentTable
            incidents={items}
            selectedIds={selection.selectedIds}
            onToggle={selection.toggle}
            onToggleVisible={selection.toggleMany}
            onOpen={(incident) => setActiveIncident(incident)}
            lastTriggerRef={lastTriggerRef}
          />
        )}
      </section>
      <IncidentDetails incident={activeIncident} onClose={closeDetails} />
    </main>
  )
}
