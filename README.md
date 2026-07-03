# BDU Asset & Income Generation Management System

A Next.js 14 (App Router) system for Bahir Dar University to register and
track fixed assets, and to record and report on internally generated income.

## Stack

- **Next.js 14** (App Router, Server Components) + TypeScript
- **Tailwind CSS** — ledger/registry-inspired design system (see `tailwind.config.ts`)
- **Prisma** ORM — swap `datasource` in `prisma/schema.prisma` for any SQL database
  (PostgreSQL by default; MySQL/SQLite work with minor field-type tweaks)
- **NextAuth.js** — credentials login with role-based access control
- **Recharts** — dashboard charts

## Roles

| Role              | Can do |
|-------------------|--------|
| Admin             | Everything, including managing user accounts |
| Asset Officer     | Register/edit assets, manage categories |
| Finance Officer   | Record income, manage income sources |
| Viewer            | Read-only access to dashboard, assets, income, reports |

Permissions are centralized in `src/lib/roles.ts` — check there before adding
new protected actions.

## Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Connect your database.** Copy `.env.example` to `.env` and set
   `DATABASE_URL` to your own PostgreSQL instance (Supabase, Neon, RDS, or
   local). Generate `NEXTAUTH_SECRET` with `openssl rand -base64 32`.

3. **Create the schema and demo data**
   ```bash
   npm run db:push
   npm run db:seed
   ```
   This creates three demo accounts (password for all: `Password123!`):
   - `admin@bdu.edu.et` — Administrator
   - `assets@bdu.edu.et` — Asset Officer
   - `finance@bdu.edu.et` — Finance Officer

   Change these passwords (or delete the seeded users) before using this in
   production.

4. **Run the app**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

## Project structure

```
prisma/schema.prisma        Data model: users, departments, asset categories,
                             assets, maintenance logs, income sources/records
src/app/
  login/                    Public sign-in page
  (dashboard)/              Authenticated area (shared sidebar + navbar layout)
    dashboard/               KPI overview, charts, recent activity
    assets/                  List, filters, register, detail, edit, categories
    income/                  List, filters, record, detail, sources
    reports/                 Asset & income breakdowns by category/department, CSV export
    users/                   Admin-only account management
  api/                      REST route handlers backing each module
src/components/
  ui/                        Design-system primitives (Button, Card, Table, Modal, …)
  layout/                    Sidebar, Navbar, session provider
  assets/, income/, dashboard/, reports/, users/, auth/
                              Feature-specific components, one file per component
src/lib/
  data/                      Server-side data-access functions (Prisma queries)
  auth.ts, roles.ts, prisma.ts, utils.ts
src/types/                  Shared TypeScript types
```

Every page is a thin server component that calls a function in `src/lib/data`
and passes plain data down to presentational components — no business logic
lives inside `.tsx` page files.

## Notes on this build environment

`npx prisma generate` could not run inside the sandbox that produced this
project, because it needs to download the Prisma query engine from
`binaries.prisma.sh`, a domain outside this sandbox's network allowlist. This
is a sandbox-only restriction — it will work normally on your machine or CI.
Run `npm install` and `npm run db:push` locally to generate the client and
verify everything compiles before deploying.

## Extending it

- **Asset disposal workflow / approval chain** — add a `DisposalRequest`
  model and a `/assets/[id]/dispose` route gated by `canManageAssets`.
- **File attachments** (receipts, asset photos) — add an `Attachment` model
  and wire up an upload route; the UI already has spots for it in the detail
  pages.
- **Budget vs. actual income** — extend `IncomeSource` with a `targetAmount`
  and chart the variance on the reports page.
- **Email notifications** — hook into the income/asset API routes once
  Anthropic/your mail provider credentials are available.
