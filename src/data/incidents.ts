import type { Incident } from '../types'

export const incidents: Incident[] = [
  {
    id: 'INC-1042', title: 'Card verification loop', customer: 'Northstar Retail', status: 'new', priority: 'critical',
    team: 'Payments', assignee: null, updatedAt: '2026-08-17T16:42:00Z',
    summary: 'Customers are returned to verification after a successful 3DS challenge.',
  },
  {
    id: 'INC-1041', title: 'Delayed login codes', customer: 'Atlas Freight', status: 'investigating', priority: 'high',
    team: 'Identity', assignee: 'Maya Chen', updatedAt: '2026-08-17T16:28:00Z',
    summary: 'One-time login codes are arriving several minutes after request for some regions.',
  },
  {
    id: 'INC-1040', title: 'Webhook retries exhausted', customer: 'Orbit Labs', status: 'waiting', priority: 'medium',
    team: 'Platform', assignee: 'Leo Martin', updatedAt: '2026-08-17T15:54:00Z',
    summary: 'A destination endpoint is returning 429 and the retry budget has been exhausted.',
  },
  {
    id: 'INC-1039', title: 'Attachment preview unavailable', customer: 'Cedar Health', status: 'investigating', priority: 'medium',
    team: 'Messaging', assignee: 'Nora Patel', updatedAt: '2026-08-17T15:31:00Z',
    summary: 'PDF previews are blank while direct attachment downloads continue to work.',
  },
  {
    id: 'INC-1038', title: 'Payout export duplicates rows', customer: 'Harbor Foods', status: 'new', priority: 'high',
    team: 'Payments', assignee: 'Maya Chen', updatedAt: '2026-08-17T14:58:00Z',
    summary: 'CSV exports may contain duplicate payout rows after changing the date range.',
  },
  {
    id: 'INC-1037', title: 'Workspace invite expired early', customer: 'Brightworks', status: 'resolved', priority: 'low',
    team: 'Identity', assignee: 'Leo Martin', updatedAt: '2026-08-17T13:45:00Z',
    summary: 'A subset of invitation links expired before the documented twenty-four hour window.',
  },
  {
    id: 'INC-1036', title: 'Message search skips archived thread', customer: 'Mosaic Legal', status: 'waiting', priority: 'medium',
    team: 'Messaging', assignee: null, updatedAt: '2026-08-17T12:52:00Z',
    summary: 'Archived threads do not appear in workspace search until they are reopened.',
  },
  {
    id: 'INC-1035', title: 'Audit export timezone mismatch', customer: 'Kite Energy', status: 'resolved', priority: 'low',
    team: 'Platform', assignee: 'Nora Patel', updatedAt: '2026-08-17T11:18:00Z',
    summary: 'Audit export timestamps use UTC while the workspace export label reports local time.',
  },
]
