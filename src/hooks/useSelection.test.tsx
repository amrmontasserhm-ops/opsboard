import { act, renderHook } from '@testing-library/react'
import { useSelection } from './useSelection'

describe('useSelection', () => {
  it('keeps selected identifiers until explicitly removed', () => {
    const { result } = renderHook(() => useSelection())
    act(() => result.current.toggle('INC-1'))
    act(() => result.current.toggleMany(['INC-2', 'INC-3'], true))
    expect([...result.current.selectedIds]).toEqual(['INC-1', 'INC-2', 'INC-3'])

    act(() => result.current.toggle('INC-2'))
    expect([...result.current.selectedIds]).toEqual(['INC-1', 'INC-3'])
  })
})
