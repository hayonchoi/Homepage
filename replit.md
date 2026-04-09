# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion

## Artifacts

### Research Lab Website (`artifacts/research-site`)
- Academic research lab site for Hchoi Lab (Seoul National University)
- Pages: Home, Research, Publications, People, News, Contact (Join Us)
- Static build is served by the Express API server at port 8080
- The site is built with React + Vite and served via `express.static` from `artifacts/research-site/dist/public`
- To update the frontend: `pnpm --filter @workspace/research-site run build` then restart the API server

### API Server (`artifacts/api-server`)
- Serves both the API at `/api` and the research site frontend at `/`
- Frontend served as static files from `artifacts/research-site/dist/public`
- Port 8080, proxied through port 80

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/research-site run build` — build the research site frontend

## Important Notes

- The research site frontend must be rebuilt (`pnpm --filter @workspace/research-site run build`) and the API server restarted after any frontend changes.
- The API server's `app.ts` serves the built frontend via `express.static`.
- The research-site workflow is set up but routes through the API server (port 8080) rather than its own port due to infrastructure constraints.

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
