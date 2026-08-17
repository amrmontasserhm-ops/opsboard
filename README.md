# OpsBoard

OpsBoard is a small React operations workspace for triaging customer incidents. It is intentionally focused on queue interactions that are common in internal tools: asynchronous filtering, selection, bulk assignment, manual refresh, and keyboard-accessible details.

## Requirements

- Node.js 20.19.x
- npm

## Commands

```bash
npm ci
npm run dev
npm run test
npm run typecheck
npm run lint
npm run build
```

`npm run check` runs type checking, linting, and the complete Vitest suite.

## Product behavior

Operators can search by incident ID, title, customer, or assignee; narrow the queue by status and team; select visible or individual rows; assign selected incidents; refresh the queue; and open incident details without leaving the page.

The app uses a local asynchronous data adapter so development and tests do not require credentials, APIs, or external services.
