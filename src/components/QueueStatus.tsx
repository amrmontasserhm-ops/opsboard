type Props = { isLoading: boolean; error: string | null; count: number }

export function QueueStatus({ isLoading, error, count }: Props) {
  const message = error ?? (isLoading ? 'Loading incidents…' : `${count} incident${count === 1 ? '' : 's'} shown`)
  return (
    <div className="queue-status" role="status" aria-live="polite" aria-atomic="true">
      {isLoading && <span className="spinner" aria-hidden="true" />}
      <span>{message}</span>
    </div>
  )
}
