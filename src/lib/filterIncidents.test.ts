import { incidents } from '../data/incidents'
import { filterIncidents } from './filterIncidents'
import { defaultFilters } from '../types'

describe('filterIncidents', () => {
  it('returns all incidents with default filters', () => {
    expect(filterIncidents(incidents, defaultFilters)).toHaveLength(incidents.length)
  })

  it('matches identifiers and customer names without case sensitivity', () => {
    expect(filterIncidents(incidents, { ...defaultFilters, query: 'northSTAR' }).map((item) => item.id)).toEqual(['INC-1042'])
    expect(filterIncidents(incidents, { ...defaultFilters, query: 'inc-1041' }).map((item) => item.id)).toEqual(['INC-1041'])
  })

  it('combines status and team constraints', () => {
    const result = filterIncidents(incidents, { query: '', status: 'new', team: 'Payments' })
    expect(result.map((item) => item.id)).toEqual(['INC-1042', 'INC-1038'])
  })
})
