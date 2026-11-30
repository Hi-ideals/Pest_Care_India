# Pest Care India — Website + Admin CMS

Monorepo for the Pest Care India public website, admin CMS and API.

```
.
├─ api/     Node.js + Express + Prisma (PostgreSQL) backend
├─ web/     React + Vite public website + admin CMS (same app, under /admin)
└─ docker-compose.yml
```

## Status

- **Phase 1:** monorepo scaffold, Docker Compose, Prisma schema, migrations and seed script.
- **Phase 2:** API routes — JWT auth with roles, CRUD for every content type, media uploads, leads module, public read API, sitemap.xml/robots.txt.
- **Phase 3:** `web` public site — home, pests, residential/commercial services, locations, blog, about, contact, book-a-survey, editable header/footer/WhatsApp button, per-page SEO + JSON-LD, lazy-loaded routes/images.
- **Phase 4:** Admin CMS, built as protected `/admin/*` routes inside the same `web` app (one package.json/node_modules/Docker service — no separate admin project) — login, role-based dashboard, CRUD for all content types, media library, menus, site settings, users (Super Admin), leads (status/notes/CSV export).
- **Phase 4.1 (current):** Full UI/UX redesign across both the public site and admin — brand palette + Poppins/Inter type system pulled from the client's logo, a Rentokil-style header (utility bar, services dropdown, sticky nav, live search), gradient hero with CTA row, redesigned footer, polished cards throughout, and a split-screen admin login + refreshed admin shell.

The public site's logo and sample content come from the client's own brochure, extracted into the seed data and `api/uploads`.

## Admin CMS (Phase 4)

Visit `/admin/login` on the `web` app (http://localhost:5173/admin/login) and sign in with one of the seeded accounts (see "Seeded accounts" above).

- **Dashboard** (`/admin`) — content counts, recent leads.
- **Leads** (`/admin/leads`, Super Admin + Sales) — status tracking, notes, CSV export.
- **Content CRUD** (Super Admin + Editor): Pests, Services, Locations, Blog (posts + categories), FAQs, Testimonials, Banners, Stats, Pages — all share one generic table+dialog-form UI driven by config objects in [`web/src/admin/config/resources`](web/src/admin/config/resources), so adding a new field is a one-line config change, not a new page.
- **Menus** (`/admin/menus`) — header/footer navigation, including one level of nesting.
- **Media Library** (`/admin/media`) — upload/browse/delete; also available as a picker inline on any image field.
- **Site Settings** (`/admin/settings`, Super Admin only) — logo, favicon, contact details, socials, default SEO.
- **Users** (`/admin/users`, Super Admin only) — create Editor/Sales/Super Admin accounts.

Built with Tailwind + hand-authored shadcn/ui-style primitives ([`web/src/components/ui`](web/src/components/ui)) on Radix UI, `sonner` for toasts, and the same TanStack Query client as the public site. The admin UI talks to the API with a JWT stored in `localStorage` (`Authorization: Bearer`), independent of the public site's requests.

## Running the web app

```powershell
cd web
npm install
npm run dev
```

Open http://localhost:5173 (the API must be running on http://localhost:4000 — see above). Copy `web/.env.example` to `web/.env` first if you haven't.

## Prerequisites

- Node.js 20+
- Docker Desktop (for PostgreSQL via Docker Compose), or a local PostgreSQL 16 instance

## Getting started (Docker, recommended)

1. Copy environment files:
   ```powershell
   Copy-Item .env.example .env
   Copy-Item api\.env.example api\.env
   ```
2. Edit `api/.env` if you want to change the default super admin credentials or JWT secret.
3. Start Postgres + API:
   ```powershell
   docker compose up -d --build
   ```
4. Run migrations and seed data inside the API container:
   ```powershell
   docker compose exec api npx prisma migrate deploy
   docker compose exec api npm run seed
   ```
5. API health check: http://localhost:4000/health

## Getting started (without Docker)

1. Start a local PostgreSQL instance and create a database matching `api/.env`'s `DATABASE_URL`.
2. Install dependencies and generate the Prisma client:
   ```powershell
   cd api
   npm install
   npx prisma generate
   ```
3. Run the migration and seed the database:
   ```powershell
   npx prisma migrate dev --name init
   npm run seed
   ```
4. Start the API in dev mode:
   ```powershell
   npm run dev
   ```

## Seeded accounts

| Role        | Email                        | Password      |
|-------------|------------------------------|---------------|
| Super Admin | admin@pestcareindia.in       | ChangeMe123!  |
| Editor      | editor@pestcareindia.in      | Editor123!    |
| Sales       | sales@pestcareindia.in       | Sales123!     |

Change these in `api/.env` (`SUPER_ADMIN_*`) before re-seeding, and rotate the seeded passwords before any shared/staging deployment.

## Prisma data model (Phase 1)

- **Users** — `SUPER_ADMIN`, `EDITOR`, `SALES` roles.
- **Pest**, **Service** (`RESIDENTIAL`/`COMMERCIAL`/`GENERAL`), **Location** (city pages) — each with `DRAFT`/`PUBLISHED` status and per-page SEO fields.
- **BlogCategory** / **BlogPost** — with author, tags, SEO fields.
- **Faq**, **Testimonial**, **Banner**, **Stat** — homepage/section content blocks.
- **Menu** / **MenuItem** — editable header/footer navigation.
- **SiteSetting** — singleton row for logo, contact numbers, WhatsApp, address, socials, default SEO.
- **Page** — flexible JSON content + SEO for static pages (home/about/contact).
- **Media** — media library records.
- **Lead** / **LeadNote** — "Book a survey" / contact leads with status tracking and notes.

See [`api/prisma/schema.prisma`](api/prisma/schema.prisma) for the full schema.

## Useful commands

```powershell
cd api
npx prisma studio          # browse the database
npx prisma migrate dev     # create a new migration
npm run seed                # re-run the seed script (idempotent upserts)
```

## API overview (Phase 2)

Base URL: `http://localhost:4000`

- `GET /health` — service healthcheck.
- `GET /sitemap.xml`, `GET /robots.txt` — generated from published content.
- `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout` — JWT in an httpOnly cookie *and* in the JSON body (use either; `Authorization: Bearer <token>` is also accepted).
- `GET/POST/PUT/DELETE /api/admin/{pests|services|locations|faqs|testimonials|banners|stats|pages}` — standard CRUD, roles: Super Admin, Editor.
- `GET/POST/PUT/DELETE /api/admin/blog-posts` and `/api/admin/blog-posts/categories` — roles: Super Admin, Editor.
- `GET/PUT /api/admin/site-settings` — singleton, Super Admin only.
- `GET /api/admin/menus`, `GET /api/admin/menus/:location`, `PUT /api/admin/menus/:location/items` — header/footer navigation, Super Admin/Editor.
- `GET/POST/DELETE /api/admin/media` — file upload (`multipart/form-data`, field `file`), served from `/uploads/...`.
- `GET/POST/PUT/DELETE /api/admin/users` — Super Admin only.
- `GET/PUT/DELETE /api/admin/leads`, `POST /api/admin/leads/:id/notes`, `GET /api/admin/leads/export.csv` — roles: Super Admin, Sales.
- `GET /api/public/*` — read-only, published-only content for the public site (pests, services, locations, blog, faqs, testimonials, banners, stats, menus, site-settings, pages).
- `POST /api/public/leads` — "Book a survey" / contact form submission; triggers an email notification (logged to the console when `SMTP_HOST` is unset).

All admin list endpoints accept `?page=&pageSize=&search=&status=DRAFT|PUBLISHED`.

## Web site overview (Phase 3)

Base URL: `http://localhost:5173`

- Pages: `/`, `/pests`, `/pests/:slug`, `/services`, `/services/residential`, `/services/commercial`, `/services/:slug`, `/locations`, `/locations/:slug`, `/blog`, `/blog/:slug`, `/about`, `/contact`, `/book-a-survey`, 404 fallback.
- Header/footer nav, contact numbers, WhatsApp button, logo and favicon all come from `/api/public/menus/*` and `/api/public/site-settings` — editable from the admin panel below, no redeploy needed.
- Per-page `<title>`/meta description/canonical/OG tags via `react-helmet-async`, plus JSON-LD (`LocalBusiness`, `Service`, `BlogPosting`) — see [`src/components/seo/Seo.jsx`](web/src/components/seo/Seo.jsx).
- Routes are code-split with `React.lazy`; images use native `loading="lazy"` via [`LazyImage`](web/src/components/ui/LazyImage.jsx).
- "Book a survey" and the Contact form both post to `/api/public/leads`.

## Next phase

5. Prerendering setup (for bot/crawler indexing) and deployment polish.

## Next phases

4. `admin`: CMS (React + Vite + Tailwind + shadcn/ui).
5. Prerendering setup (for bot/crawler indexing) and deployment polish.
