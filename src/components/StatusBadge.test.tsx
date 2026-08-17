import { render, screen } from '@testing-library/react'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it.each([
    ['new', 'New'],
    ['investigating', 'Investigating'],
    ['waiting', 'Waiting'],
    ['resolved', 'Resolved'],
  ] as const)('renders a text cue for %s state', (status, label) => {
    render(<StatusBadge status={status} />)
    expect(screen.getByText(label)).toBeVisible()
  })
})
