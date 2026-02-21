# Setup Complete — NextGen Mission Critical

## 1. Vercel (Deployed)

- **Production URL:** https://nextgen-mission-critical.vercel.app
- **Project:** nextgen-mission-critical (linked via `.vercel`)
- **Deploy:** `npx vercel deploy --prod` from repo root

### Add environment variables in Vercel Dashboard

1. Go to https://vercel.com/logans-projects-8af184d7/nextgen-mission-critical/settings/environment-variables
2. Add:

| Name | Value | Environment |
|------|-------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://elxxrnjpzzfrzrtdvrev.supabase.co` | Production, Preview |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | *(see below)* | Production, Preview |
| `NEXT_PUBLIC_CALENDLY_URL` | Your Cal.com/Calendly link | Production, Preview |
| `NEXT_PUBLIC_ELEVENLABS_AGENT_ID` | `agent_9101khybzwrsfb995dxda4k7jhv8` | Production, Preview |

**NEXT_PUBLIC_SUPABASE_ANON_KEY:** Get from [Supabase Dashboard](https://supabase.com/dashboard/project/elxxrnjpzzfrzrtdvrev/settings/api) → Settings → API → Project API keys → anon public. Do not commit to version control.

3. Redeploy: Settings → Deployments → ⋮ on latest → Redeploy

---

## 2. Supabase (Created and Migrated)

- **Project:** nextgen-mission-critical
- **URL:** https://elxxrnjpzzfrzrtdvrev.supabase.co
- **Dashboard:** https://supabase.com/dashboard/project/elxxrnjpzzfrzrtdvrev
- **Migration:** `leads` table created with RLS

### Database password

The project was created with a randomly generated password. To view or reset:
1. Go to Supabase Dashboard → Project Settings → Database
2. Use "Reset database password" if needed

---

## 3. Calendly / Cal.com

- Set `NEXT_PUBLIC_CALENDLY_URL` in Vercel to your scheduling link (e.g. `https://calendly.com/your-link` or `https://app.cal.com/your-link`)
- The Contact page "Schedule a Call" button will use this URL

---

## Local development

`apps/web/.env.local` has been created with Supabase credentials. Update `NEXT_PUBLIC_CALENDLY_URL` with your scheduling link.

```bash
npm run dev
```
