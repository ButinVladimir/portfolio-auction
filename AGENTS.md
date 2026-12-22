<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Repository guidance

## Project overview

- This is a Next.js 16 App Router project using React 19, TypeScript, and Tailwind CSS 4.
- PostgreSQL is accessed through `pg`; backend dependencies are wired with Inversify.
- The `@/*` TypeScript alias maps to `src/*`.

## Setup and commands

- Install dependencies with `npm install` (the repository uses `package-lock.json`).
- Copy `.env.example` to `.env.local` and configure the PostgreSQL variables. `DATABASE_URL` is used by migration tooling; `POSTGRES_*` variables are used by the application pool.
- Run the development server with `npm run dev`.
- Run lint with `npm run lint`.
- Run a production build with `npm run build`.
- Run migrations with `npm run migrate -- up` or `npm run migrate -- down`.
- Use `npm run prettier` only when repository-wide formatting is intended; it writes files.

## Source layout

- `src/app/` contains App Router routes, layouts, loading states, UI, and server actions.
- `src/backend/` contains the PostgreSQL client, Inversify container, service identifiers, DAOs, and services.
- `src/backend/dao/<domain>/` contains DAO interfaces, table-row types, and PostgreSQL queries.
- `src/backend/services/<domain>/` contains domain behavior and transaction orchestration.
- `migrations/` contains `node-pg-migrate` migrations.
- `public/` contains static assets.

## Implementation conventions

- Prefer existing project patterns over introducing a new abstraction.
- Keep database and backend logic in `src/backend/`; keep route-facing code in `src/app/`.
- Use server actions for route mutations. Server action modules should start with `'use server'`, validate input with Zod, and return structured errors rather than throwing for expected validation failures.
- Resolve backend services through `src/backend/container.ts` and `src/backend/identifiers.ts`; register new implementations in the container and identifiers.
- Keep DAO methods focused on SQL and table mappings. Put transaction boundaries and cross-DAO behavior in services.
- Use `PoolClient` for operations that participate in an existing transaction. Acquire connections in services and release them in `finally`.
- Use `@/*` imports for cross-directory source imports.
- Preserve strict TypeScript types and discriminated unions. Avoid `any` and unnecessary casts.
- Use parameterized SQL (`$1`, `$2`, etc.) and never interpolate user input into queries.
- Keep route components and form UI focused; put shared schema/type definitions in `_lib`, mutations in `_actions` and UI parts into `_ui`.
- Follow the existing single-quote, semicolon, and two-space formatting style. Run lint and build after meaningful changes.

## Database changes

- Add a timestamped migration under `migrations/` and implement both `up` and `down`.
- Keep migration names and PostgreSQL identifiers consistent with existing migrations.
- Do not modify an applied migration; add a new migration for schema changes.
