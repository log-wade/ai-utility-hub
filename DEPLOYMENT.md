# Deployment Guide — NextGen Mission Critical

## Quick Start

1. Copy `.env.example` to `.env.local` and fill in values
2. Create Supabase project and run migration
3. Import repo to Vercel, set Root Directory to `apps/web`
4. Add environment variables in Vercel
5. Deploy

---

## Vercel (Marketing Site)

1. **Create Vercel account** and connect your GitHub repository
2. **Import project** — Vercel detects Turborepo
3. **Set Root Directory** to `apps/web` (Settings → General)
4. **Build settings** (usually auto-detected):
   - Framework: Next.js
   - Build Command: `turbo run build`
   - Install Command: `npm install` (runs from repo root)
5. **Environment variables** (Settings → Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_CALENDLY_URL` — your Cal.com/Calendly scheduling link. Set this in Vercel so the Contact page "Schedule a Call" button and AI agent instructions use the correct link.
6. **Deploy** — Push to `main` for production; preview deployments for PRs
7. **SSL** — Automatic via Vercel

## Domain

- Point `nextgenmissioncritical.com` to your Vercel project (Settings → Domains)
- Add 301 redirects for any alternate domains

---

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run the migration:
   - **Option A:** `npx supabase db push` (requires Supabase CLI linked to project)
   - **Option B:** Open Supabase Dashboard → SQL Editor, paste and run `supabase/migrations/20260220000000_create_leads.sql`
3. Copy Project URL and anon key from Settings → API
4. Add to Vercel and `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Analytics

Vercel Analytics is included. Page views are tracked automatically when deployed on Vercel. No extra configuration needed.

**Lead metrics:** Custom events (form submit, AI conversation start, scheduling CTA click) and Cal.com/Calendly webhook integration are documented in **`LEAD_METRICS.md`**.

---

## Autodesk Platform Services (APS) — Design Automation

For autonomous AutoCAD and Revit workflows (CAD/BIM automation for data center design), the hive uses the **aps-design-automation** MCP server. This is optional and runs locally.

### Quick setup (Steps 1–4)

See **`packages/ai/docs/APS-SETUP-PLAYBOOK.md`** for full instructions.

```bash
npm run aps:mcp:build   # Build MCP server (once)
npm run aps:setup       # Prompts for Client ID + Secret; updates .env.local + .cursor/mcp.json
npm run aps:verify      # Verify credentials and list AppBundles/Activities
```

Restart Cursor after setup. Create an Activity per the playbook before submitting WorkItems.
