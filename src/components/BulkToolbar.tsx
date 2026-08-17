type Props = {
  selectedCount: number
  onAssign: (assignee: string) => Promise<void>
  onClear: () => void
  isBusy: boolean
}

export function BulkToolbar({ selectedCount, onAssign, onClear, isBusy }: Props) {
  if (selectedCount === 0) return null

  return (
    <div className="bulk-toolbar" aria-label="Bulk incident actions">
      <strong>{selectedCount} selected</strong>
      <div className="bulk-actions">
        <button className="secondary-button" type="button" disabled={isBusy} onClick={() => void onAssign('Alex Morgan')}>Assign to me</button>
        <button className="text-button" type="button" disabled={isBusy} onClick={onClear}>Clear selection</button>
      </div>
    </div>
  )
}
