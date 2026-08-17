export function AppHeader() {
  return (
    <header className="app-header">
      <div>
        <p className="eyebrow">Operations</p>
        <h1>Incident queue</h1>
        <p className="header-copy">Triage incoming issues without losing track of active investigations.</p>
      </div>
      <div className="operator-chip" aria-label="Signed in operator">
        <span className="operator-avatar" aria-hidden="true">AM</span>
        <span>Alex Morgan</span>
      </div>
    </header>
  )
}
