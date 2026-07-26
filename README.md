# Student Information Portal

A student information portal built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Prisma 7** backed by a **MySQL** database. It currently serves a small set of pages (home, about, contact, student list, student profile) plus a JSON API for students.

## High-Level Architecture

An editable diagram of everything below lives in [`architecture.excalidraw`](architecture.excalidraw) (open it at [excalidraw.com](https://excalidraw.com) or with the VS Code Excalidraw extension).

```
Browser
  │
  ├── Pages (React Server Components, no client components)
  │     /  /about  /contact                   static pages
  │     /students                             list + "add student" form + delete
  │     /students/profile/[id]                details + edit form + delete
  │           │ reads                  │ mutations (forms)
  │           │ findMany/findUnique    ▼
  │           │                lib/actions.ts — Server Actions
  │           │                (create · update · delete + revalidatePath)
  │           │                        │
  └── JSON API                         │
        /api/students        GET, POST │
        /api/students/[id]   GET, PATCH, DELETE
              │                        │
              ▼                        ▼
        lib/prisma.ts  ── PrismaClient singleton + MariaDB driver adapter
              │
              ▼
        generated/prisma/          client generated from prisma/schema.prisma
              │
              ▼
        MySQL (student_portal_db)  via DATABASE_URL
```

All data flows through Prisma. Pages read straight from the database in Server Components; the forms mutate through Server Actions in `lib/actions.ts` (which call `revalidatePath` so lists refresh); and `/api/students` exposes the same CRUD operations as a JSON API for external clients.

Everything under `app/` is a React Server Component (there are no `"use client"` directives), so all rendering happens on the server.

### Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | Next.js 16.2.10 (App Router) | Turbopack default; async `params`/`searchParams` are mandatory in v16 |
| UI | React 19, Tailwind CSS v4 | CSS-first Tailwind config in `app/globals.css` (`@theme inline`), no `tailwind.config.js` |
| ORM | Prisma 7.9.0 | New `prisma-client` generator, driver-adapter architecture (mandatory in v7) |
| DB driver | `@prisma/adapter-mariadb` | Uses the `mariadb` driver to talk to MySQL |
| Database | MySQL | `student_portal_db`, one table: `Student` |

## Low-Level Details

### Routes

| Route | File | Description |
|---|---|---|
| `/` | `app/page.tsx` | Welcome page |
| `/about` | `app/about/page.tsx` | Static about blurb |
| `/contact` | `app/contact/page.tsx` | Static contact card |
| `/students` | `app/students/page.tsx` | Student list from the database, "add student" form, per-row delete |
| `/students/profile/[id]` | `app/students/profile/[id]/page.tsx` | Student details from the database, edit form, delete (404 for unknown ids) |
| `GET /api/students` | `app/api/students/route.ts` | All students as JSON |
| `POST /api/students` | `app/api/students/route.ts` | Create a student (400 missing fields, 409 duplicate) |
| `GET /api/students/[id]` | `app/api/students/[id]/route.ts` | One student (404 if not found) |
| `PATCH /api/students/[id]` | `app/api/students/[id]/route.ts` | Partial update (400/404/409 errors) |
| `DELETE /api/students/[id]` | `app/api/students/[id]/route.ts` | Delete (204 on success, 404 if not found) |

Shared chrome (nav header linking Home / Students / About / Contact, Geist fonts) lives in `app/layout.tsx`.

### Prisma layer

| File | Role |
|---|---|
| `prisma/schema.prisma` | Schema. Generator is the Prisma 7 `prisma-client` provider with a custom output of `../generated/prisma`; datasource is `mysql` with no inline URL (v7 moves that to config) |
| `prisma.config.ts` | Prisma CLI config: loads `.env` via `dotenv/config`, supplies `DATABASE_URL` to CLI commands (`migrate`, `studio`, …) and registers the seed command |
| `lib/prisma.ts` | Runtime client: `new PrismaMariaDb(process.env.DATABASE_URL)` driver adapter passed to `PrismaClient`, cached on `globalThis` so dev hot-reload doesn't leak connections |
| `lib/actions.ts` | `"use server"` actions used by the page forms: `createStudent`, `updateStudent`, `deleteStudent` (duplicate/missing-field errors surface via `?error=` query params) |
| `prisma/seed.ts` | Seeds 20 students via `createMany` with `skipDuplicates` — safe to re-run (`npm run db:seed` or `npx prisma db seed`) |
| `generated/prisma/` | Generated TypeScript client (gitignored; recreated by `prisma generate`, which runs automatically via the `postinstall` script) |
| `prisma/migrations/20260726064521_init/` | Initial migration creating the `Student` table with unique indexes on `studentId` and `email` |

Note that `DATABASE_URL` is read in **two independent places**: `prisma.config.ts` for the CLI, and `lib/prisma.ts` for the running app. Next.js loads `.env` automatically for the app; the CLI needs the `dotenv/config` import.

**`Student` model:**

```prisma
model Student {
  id        Int      @id @default(autoincrement())
  studentId String   @unique
  firstName String
  lastName  String
  email     String   @unique
  createdAt DateTime @default(now())
}
```

### Conventions

- **Path alias:** `@/*` maps to the repo root (`tsconfig.json`), e.g. `@/lib/prisma`, `@/generated/prisma/client`.
- **Strict TypeScript**, ESLint flat config (`eslint.config.mjs`) with `eslint-config-next`.
- **No `src/` directory** — application code lives in `app/` and `lib/` at the repo root.

## Getting Started

1. **Install dependencies** (this also runs `prisma generate`):

   ```bash
   npm install
   ```

2. **Configure the database.** Copy the template and fill in your local MySQL credentials:

   ```bash
   cp .env.example .env
   ```

3. **Create the database and run migrations** (MySQL must be running):

   ```bash
   npx prisma migrate dev
   ```

4. **Seed 20 students:**

   ```bash
   npm run db:seed
   ```

5. **Start the dev server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000). The students API is at [http://localhost:3000/api/students](http://localhost:3000/api/students).

Other useful commands: `npm run build`, `npm run lint`, `npx prisma studio`, `npx prisma validate`.

## Known Issues / Roadmap

- `app/layout.tsx` metadata still describes the app as "built with Next.js 13" (it's 16).
- No authentication — anyone who can reach the app can create, edit, or delete students.
- Server Action errors are passed via `?error=` query params; a nicer approach would be `useActionState` with inline field errors.

### Fix history

- **Prisma audit fixes:** the MariaDB adapter previously received only `host`/`port` (no user/password/database), so every runtime query failed — it now uses `DATABASE_URL`. A stale duplicate generated client at `src/generated/prisma/` was removed; `.gitignore` now ignores the real `/generated/prisma`; a `postinstall` script regenerates the client; `dotenv` was declared and unused packages (`@prisma/adapter-pg`, `pg`, `mysql2`) removed.
- **CRUD milestone:** the hardcoded student array (`app/students/studentData/`) was deleted and both pages now read from MySQL; full CRUD exists via Server Actions (UI) and the JSON API; the database is seeded with 20 students; the invalid nested `<p>` markup in the profile page was fixed in the rewrite.
