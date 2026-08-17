import { render, screen } from '@testing-library/react'
import { App } from './App'

describe('App', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('loads the operations queue and exposes primary controls', async () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Incident queue' })).toBeVisible()
    expect(screen.getByRole('status')).toHaveTextContent('Loading incidents')

    await vi.advanceTimersByTimeAsync(600)

    expect(screen.getByText('INC-1042')).toBeVisible()
    expect(screen.getByRole('status')).toHaveTextContent('8 incidents shown')
    expect(screen.getByRole('button', { name: 'Refresh' })).toBeEnabled()
  })
})
