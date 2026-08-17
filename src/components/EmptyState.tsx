export function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="empty-state">
      <div className="empty-icon" aria-hidden="true">⌕</div>
      <h2>No incidents match these filters</h2>
      <p>Try a broader search or reset the queue filters.</p>
      <button className="primary-button" type="button" onClick={onReset}>Reset filters</button>
    </div>
  )
}
