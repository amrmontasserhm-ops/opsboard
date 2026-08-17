import { createRef } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { incidents } from '../data/incidents'
import { IncidentTable } from './IncidentTable'

describe('IncidentTable', () => {
  it('supports row selection and visible selection with labeled controls', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    const onToggleVisible = vi.fn()
    render(
      <IncidentTable
        incidents={incidents.slice(0, 2)} selectedIds={new Set()} onToggle={onToggle}
        onToggleVisible={onToggleVisible} onOpen={vi.fn()} lastTriggerRef={createRef<HTMLButtonElement>()}
      />,
    )

    await user.click(screen.getByRole('checkbox', { name: 'Select INC-1042' }))
    expect(onToggle).toHaveBeenCalledWith('INC-1042')

    await user.click(screen.getByRole('checkbox', { name: 'Select all visible incidents' }))
    expect(onToggleVisible).toHaveBeenCalledWith(['INC-1042', 'INC-1041'], true)
  })

  it('opens details from a semantic button', async () => {
    const user = userEvent.setup()
    const onOpen = vi.fn()
    render(
      <IncidentTable
        incidents={[incidents[0]]} selectedIds={new Set()} onToggle={vi.fn()}
        onToggleVisible={vi.fn()} onOpen={onOpen} lastTriggerRef={createRef<HTMLButtonElement>()}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Open details for INC-1042' }))
    expect(onOpen).toHaveBeenCalledWith(incidents[0], expect.any(HTMLButtonElement))
  })
})
