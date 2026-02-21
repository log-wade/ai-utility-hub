# NextGen Mission Critical

**The Owner's Representative for Sub-5MW Data Centers**

A marketing site and lead capture platform for NextGen Mission Critical — purpose-built for data centers under 5MW (edge, AI, enterprise).

**Live site:** [nextgen-mission-critical.vercel.app](https://nextgen-mission-critical.vercel.app)

---

## Tech Stack

- **Monorepo:** Turborepo + npm workspaces
- **Marketing site:** Next.js 15 (App Router), React 19
- **UI:** Tailwind CSS, shadcn/ui-style components
- **Database:** Supabase (PostgreSQL, RLS)
- **Analytics:** Vercel Analytics
- **Deploy:** Vercel

---

## Project Structure

```
nextgen-mission-critical/
├── apps/web/           → Marketing site (Next.js)
├── packages/ui/        → Shared components (Button, Card, Input, Dialog, Navigation)
├── packages/config/    → Tailwind, TypeScript configs
├── packages/database/  → Supabase client
├── packages/ai/        → AI utilities (placeholder)
├── supabase/           → Migrations, RLS policies
└── Create.md           → Full creation roadmap
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 10+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

### Environment Variables

Copy `.env.example` to `apps/web/.env.local` and add:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon key
- `NEXT_PUBLIC_CALENDLY_URL` — Cal.com or Calendly scheduling link

See [SETUP_COMPLETE.md](./SETUP_COMPLETE.md) for production values.

---

## Deployment

```bash
npx vercel deploy --prod
```

Configured via root `vercel.json`. Environment variables must be set in the Vercel dashboard.

---

## Documentation

| File | Description |
|------|-------------|
| [Create.md](./Create.md) | Full creation roadmap (Phase 1–4) |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Vercel + Supabase setup guide |
| [GIT_WORKFLOW.md](./GIT_WORKFLOW.md) | Branching strategy, PR process |
| [SETUP_COMPLETE.md](./SETUP_COMPLETE.md) | Credentials, env vars, post-setup steps |

---

## License

Private — NextGen Mission Critical. All rights reserved.
