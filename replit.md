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

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## YatraSoul — India Trip Planner

**Artifact**: `artifacts/yatrasoul` (port 22452, preview at `/`)  
**API Server**: `artifacts/api-server` (port 8080, proxied at `/api/`)

### Features Built
- Full frontend with wouter routing, Framer Motion animations, Playfair Display + Plus Jakarta Sans fonts
- **Pages**: Home, Destinations (list + detail), Hotels (list + detail), Itineraries (list + detail), Experiences (list + detail), AI Trip Planner wizard, Budget Calculator, Weather, Deals, Compare, Blog, Auth, Account
- **API**: 20+ endpoints — destinations, hotels, itineraries, experiences, reviews, bookings, stats, weather, budget estimator, AI plan generator
- **Database**: PostgreSQL with Drizzle ORM — tables: destinations, hotels, room_types, itineraries, experiences, reviews, bookings, saved_items

### Database Seed Data
- 12 destinations (Agra, Jaipur, Udaipur, Goa, Alleppey, Leh-Ladakh, Varanasi, Jaisalmer, Delhi, Munnar, Darjeeling, Mumbai)
- 10 hotels (5-star palaces, budget hostels, heritage properties)
- 3 itineraries (Golden Triangle 7D, Kerala 10D, Rajasthan Royal 14D)
- 10 experiences (tiger safari, houseboat, camel safari, Ganga aarti, hot air balloon, yoga, scuba, cooking class, trek, ayurveda)

### Important Notes
- After running codegen, must fix `lib/api-zod/src/index.ts` to only export `./generated/api` (NOT `./generated/types`)
- API server uses `PORT` env var (defaults to 8080)
- Frontend uses Orval-generated hooks from `@workspace/api-client-react`
