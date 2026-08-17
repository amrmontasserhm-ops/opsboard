import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { incidents } from '../data/incidents'
import { IncidentDetails } from './IncidentDetails'

describe('IncidentDetails', () => {
  it('exposes a labeled modal and closes with Escape', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<IncidentDetails incident={incidents[0]} onClose={onClose} />)

    expect(screen.getByRole('dialog', { name: incidents[0].title })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Close incident details' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
