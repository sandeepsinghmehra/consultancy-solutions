# AI Consultancy Demo Platform

Premium locked client demo system built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui-style components
- Recharts
- Framer Motion

## Key Features

- Locked `/demo` portal with middleware route protection.
- Three access methods:
  - Demo token
  - Magic link
  - OTP email (simulated delivery)
- Signed cookie sessions with expiry.
- Read-only demo modules:
  - Dashboard
  - Solutions Preview
  - CMS Demo
  - Admin Panel Demo
  - SaaS Workspace Demo
- Iframe preview engine:
  - Template switcher
  - Desktop/tablet/mobile device toggles
  - Fullscreen preview
- Guided tour with floating popover, progress, skip, and replay.
- Mock API layer with seeded datasets and simulated latency.
- Loading states + skeleton UI for async demo data.

## Demo Auth Environment Variables

```bash
DEMO_ACCESS_TOKEN=your-shared-demo-token
DEMO_AUTH_SECRET=your-long-random-signing-secret
```

Optional local defaults are used if unset.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo Routes

- `GET /demo/access` access portal
- `POST /api/demo/auth` token auth
- `POST /api/demo/magic-link` generate magic link
- `GET /api/demo/claim` claim signed magic link
- `GET /api/demo/token` demo token URL login
- `POST /api/demo/otp/send` issue OTP challenge
- `POST /api/demo/otp/verify` verify OTP and start session
- `POST /api/demo/logout` end session

## Mock API Routes

- `GET /api/demo/mock`
- `GET /api/demo/mock/dashboard`
- `GET /api/demo/mock/solutions`
- `GET /api/demo/mock/users`
- `GET /api/demo/mock/projects`
- `GET /api/demo/mock/orders`
- `GET /api/demo/mock/analytics`
- `GET /api/demo/mock/cms-pages`
- `GET /api/demo/mock/notifications`

## Project Structure

```text
src/
  app/
    api/demo/*              # demo auth + mock APIs
    demo/(portal)/*         # protected dashboard modules
    demo/access             # login access page
    preview/*               # iframe templates
  components/
    demo/*                  # demo shell, charts, dialogs, tour
    ui/*                    # reusable shadcn-style primitives
  content/
    demo-data.ts            # page content + configs
  lib/
    demo-auth.ts            # signed session token logic
    demo-otp-store.ts       # OTP challenge store
    demo-mock-db.ts         # seeded mock db and latency
  mock-data/
    *.json                  # users/projects/orders/analytics/cms/notifications
middleware.ts               # demo route protection
```
