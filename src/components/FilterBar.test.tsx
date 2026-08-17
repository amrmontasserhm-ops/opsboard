import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FilterBar } from './FilterBar'
import { defaultFilters } from '../types'

describe('FilterBar', () => {
  it('reports search changes with the complete filter state', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<FilterBar filters={defaultFilters} onChange={onChange} onReset={vi.fn()} />)

    await user.type(screen.getByRole('searchbox', { name: 'Search' }), 'card')
    expect(onChange).toHaveBeenLastCalledWith({ ...defaultFilters, query: 'd' })
  })

  it('keeps reset disabled until a filter is active', () => {
    const { rerender } = render(<FilterBar filters={defaultFilters} onChange={vi.fn()} onReset={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled()
    rerender(<FilterBar filters={{ ...defaultFilters, status: 'new' }} onChange={vi.fn()} onReset={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Reset' })).toBeEnabled()
  })
})
