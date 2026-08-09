# personal-finance-os-back

Backend broker baseline for Personal Finance OS.

## Stack

- Node.js + TypeScript
- Fastify
- SQLite (`node:sqlite`) for persistence bootstrap
- Pluggy official Node SDK
- Vitest

## Scripts

- `npm run dev`: run local API in watch mode
- `npm run lint`: run lint checks
- `npm run typecheck`: run TypeScript checks
- `npm run test`: run tests
- `npm run build`: compile TypeScript to `dist`
- `npm run start`: run compiled API
- `npm run security:audit`: scan tracked files for accidental secret leakage patterns

## First endpoint

- `GET /health` -> `{ "status": "ok" }`

## Broker secret loading

Required environment variables:

- `BROKER_PORT`
- `BROKER_HOST`

The backend fails fast if required variables are missing.

## Logging and Security Guardrails

- Fastify logger uses explicit redaction paths for credentials, auth headers, and secret config fields.
- Security audit script validates `.env` hygiene and scans tracked files for secret-like patterns.
