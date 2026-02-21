# NextGen Mission Critical — Creation Action Plan

> Distilled from the Platform Architecture & Technology Strategy v1.0 (Feb 2026).
> A prioritized, actionable checklist for building NextGen from zero to investor-ready.

---

## Pre-Build: Foundation Setup

### Legal & Business Entity
- [ ] Form LLC and obtain EIN
- [ ] Open dedicated business bank account
- [ ] Separate all NextGen expenses from personal finances
- [ ] Dedicate a personal laptop — no work computer for any NextGen development

### Domain & Email
- [ ] Point `nextgenmissioncritical.com` to Vercel
- [ ] Set up 301 redirects from all other owned domains to `.com`
- [ ] Configure Google Workspace or Microsoft 365 ($7/user/mo)
- [ ] Create professional email addresses: `team@`, `hello@`, `support@`

### Accounts & Services
- [ ] Create personal GitHub account (not work-affiliated)
- [ ] Create Vercel account and connect to GitHub
- [ ] Create Supabase project (Pro tier)
- [ ] Set up Sentry free tier for error monitoring

---

## Phase 1: The Front Door (Months 1-3) — ~$200-400/mo

> **Goal:** Live marketing site + AI lead generation + SEO authority building.

### Week 1-2: Project Setup & Infrastructure

- [x] **Monorepo scaffold** — Initialize GitHub monorepo with Turborepo
  ```
  nextgen-mission-critical/
    apps/web/            → Marketing site (Next.js)
    packages/ui/         → Shared component library (shadcn/ui + custom)
    packages/config/     → Shared Tailwind, TypeScript, ESLint config
    packages/database/   → Supabase client, types, migrations
    packages/ai/         → AI agent utilities, prompts, tool definitions
    supabase/            → Database migrations, seed data, RLS policies
  ```
- [x] **Vercel deployment pipeline** — Deployed to nextgen-mission-critical.vercel.app; add env vars in dashboard
- [ ] **SSL** — Verify automatic provisioning via Vercel
- [x] **Design system foundation** — Configure Tailwind with brand colors, typography, spacing
- [x] **Core UI components** — Build Button, Card, Input, Dialog, Navigation via shadcn/ui
- [x] **Git workflow** — Documented in GIT_WORKFLOW.md: main = prod, feature branches, PRs

### Week 2-4: Marketing Website (Next.js App Router + SSG)

- [x] **Homepage** — Hero, solution overview, services summary, CTA
- [x] **Services pages** (individual, SEO-optimized):
  - [x] Site Selection
  - [x] Design Oversight
  - [x] Budget & Schedule Management
  - [x] Construction Oversight
  - [x] Commissioning
- [x] **About / Team** — Mission, values, 10+ years experience
- [x] **Resources / Insights** — Blog engine (placeholder; MDX upgrade planned)
- [x] **Contact** — Form writing to Supabase + Cal.com/Calendly scheduling link
- [x] **Mobile responsiveness** — Hamburger nav, responsive padding, touch-friendly layouts

### Week 4-6: AI-Powered Lead Generation

- [ ] **ElevenLabs Conversational AI widget** — Embed floating button on marketing site
- [ ] **Knowledge base** — Feed agent competitive brief, service descriptions, cost benchmarks, FAQs
- [ ] **Lead qualification flow** — Agent asks: project size, timeline, location, budget range, existing team
- [ ] **Routing logic** — Schedule call (Cal.com API) / send to resources / capture for follow-up
- [ ] **Guardrails** — No specific pricing, no legal advice, no competitor disparagement
- [ ] **Escalation rules** — Hand off to partner for: high-budget projects, explicit human request, frustration detected
- [ ] **CRM capture** — Log all conversations to Supabase (contact info, transcript, qualification score)

### Week 2-6: Content Marketing (ongoing)

- [ ] Publish minimum 5-10 blog posts / resource pages before Phase 1 close
- [ ] Target identified content gaps:
  - [ ] Sub-5MW planning guides
  - [ ] Cost-per-MW benchmarking
  - [ ] Modular vs. traditional frameworks
  - [ ] Edge AI infrastructure content
  - [ ] Commissioning checklists
- [ ] **Cadence:** 1 piece per week minimum — use Claude to draft, add genuine domain expertise

### Phase 1 Exit Criteria
- [ ] Production site live at `nextgenmissioncritical.com` with SSL and professional email
- [ ] 5-10 published content pieces targeting identified gaps
- [ ] AI voice/text agent qualifying leads and routing appropriately
- [x] Lead capture (forms + AI conversations) stored in Supabase — leads table, contact form wired
- [x] Analytics active: page views (Vercel Analytics); form submissions in Supabase; agent interactions when AI widget added

---

## Phase 2: The Investor Demo (Months 3-6) — ~$300-600/mo

> **Goal:** Interactive tools + enhanced AI + backend API foundation = investor-ready demo.

### Interactive Public Tools (tools.nextgenmissioncritical.com)

- [ ] **Data Center Planning Suite** — Port existing HTML tool to Next.js/React
  - [ ] Backend persistence (save/load via Supabase)
  - [ ] Export to PDF
  - [ ] AI-powered recommendations
- [ ] **DC Competitive Landscape Explorer** — Rebuild in React with filtering, search, live data
- [ ] **Edge AI Content Hub** — Enhance with dynamic content and AI-generated market insights
- [ ] **Cost-Per-MW Calculator** — Inputs: facility type, location, tier, cooling, power density → benchmarked estimates
- [ ] **Modular vs. Traditional Decision Framework** — Guided questionnaire → build approach recommendation

### Enhanced AI Capabilities

- [ ] **Text-based chat widget** — Alongside voice agent on marketing site
- [ ] **Tool-calling agent** — AI invokes calculators/tools conversationally ("What would a 2MW edge facility cost in Texas?")
- [ ] **Conversation continuity** — Context carries from AI chat to form submission to partner follow-up

### Backend API Foundation

- [ ] **Database schema design** — Tables: users, organizations, projects, partners, conversations, leads, documents
- [ ] **Row Level Security** — Enforce from day one at the database level
- [ ] **API routes** — Next.js API routes or Supabase Edge Functions for tool calculations, lead capture, AI orchestration
- [ ] **Authentication setup** — Supabase Auth: email/password, Google OAuth, magic links (ready for Phase 3)

### Content Momentum

- [ ] Scale to 15-25 published resources
- [ ] Track organic search traffic growth
- [ ] Establish social media presence

### Phase 2 Exit Criteria
- [ ] 15-minute investor-ready demo: marketing site → tools → AI agents → portal preview
- [ ] Prospects actively using public tools (measurable engagement data)
- [ ] Database, auth, and API layer production-ready
- [ ] 15-25 published resources with beginning organic search traffic

---

## Phase 3: The Platform MVP (Months 6-12) — ~$500-1,000/mo

> **Goal:** Authenticated client portal + paying clients + revenue validation + fundraise readiness.

### Client Portal (app.nextgenmissioncritical.com)

- [ ] **Onboarding flow** — Sign up → select service tier → enter project basics → project workspace created
- [ ] **Project dashboard** — Status, milestones, budget tracking, document library, team members, activity feed
- [ ] **AI project assistant** — RAG access to client project docs, industry knowledge, cost benchmarks
- [ ] **Document management** — Secure upload, version control, AI-powered document analysis
- [ ] **Communication hub** — In-app messaging between client, NextGen team, and project partners

### Service Spectrum Implementation

- [ ] **Tier 1 — AI-Powered** — Automated reports, AI recommendations, self-service tracking (lowest price)
- [ ] **Tier 2 — Hybrid** — AI handles routine tasks; partner handles strategy, negotiations, meetings (mid-range)
- [ ] **Tier 3 — Full-Service** — Dedicated human engagement + AI tools (premium pricing)

### Revenue Model Activation

- [ ] Project-based fees (monthly retainer or % of project cost, tiered by service level)
- [ ] Platform subscription (base access fee for tools, AI assistant, doc management)
- [ ] Tool access fees (premium tools a la carte or bundled)

### Phase 3 Exit Criteria
- [ ] 1-3 paying clients actively using the platform
- [ ] Revenue sufficient to validate the business model
- [ ] Pitch deck, live demo, and traction metrics ready for investor conversations
- [ ] Partner successfully delivering consulting services through the platform

---

## Phase 4: The Marketplace (Post-Funding)

> **Goal:** Multi-sided marketplace connecting owners, A/E/C partners, vendors, and service providers.
> **Requires:** Funded engineering team.

### Monorepo Expansion
- [ ] Add `apps/portal/` — Client portal (if not already separated)
- [ ] Add `apps/partners/` — Partner portal (Next.js)

### A/E/C Partner Portal (partners.nextgenmissioncritical.com)

- [ ] **Partner onboarding** — Profiles: capabilities, certifications, geographic reach, project history, availability
- [ ] **Membership tiers** — Free (basic profile + limited leads) → Premium (full tools + priority leads + analytics)
- [ ] **Lead distribution engine** — Match qualified project leads to partner capabilities, location, budget
- [ ] **Collaboration tools** — Bidding, proposals, document sharing, in-platform communication
- [ ] **Stripe subscriptions** — Monetize partner membership tiers

### Real-Time Data Pipelines

- [ ] **Equipment vendor API integrations** — Schneider, Vertiv, Eaton: pricing, lead times, availability
- [ ] **Market data feeds** — Power pricing by region, construction cost indices, permitting timelines, labor availability
- [ ] **AI-powered synthesis** — Real-time data → actionable recommendations

### Advanced AI Workflows

- [ ] Automated specification generation (client inputs → MEP specs with human review)
- [ ] RFP automation (AI drafts → distributes to qualified partners)
- [ ] Construction document analysis (errors, omissions, compliance)
- [ ] Predictive analytics (budget forecasting, schedule risk, vendor performance)

---

## Investor-Readiness Checklist (Months 9-12)

### Must-Have for Demo
- [ ] Live production site at `nextgenmissioncritical.com` with real traffic data
- [ ] Working AI agent — investors can call/chat and experience lead qualification live
- [ ] 2-3 interactive tools producing useful outputs with real data
- [ ] Authenticated portal walkthrough (even with 1-2 clients)
- [ ] Traction metrics: traffic, AI conversations, tool usage, lead conversion, revenue
- [ ] Technical architecture diagram: three-product architecture, shared infra, expansion paths
- [ ] Security overview document: data handling, encryption, access controls, compliance roadmap

### Nice-to-Have
- [ ] Active GitHub commit history showing consistent development velocity
- [ ] Real-time monitoring dashboard (uptime + performance)
- [ ] Partner letters of intent from A/E/C firms
- [ ] Waitlist / pipeline of captured leads and prospect conversations

---

## Standing Rules (The 12 Commandments)

1. Ship the marketing site first. Everything else follows.
2. Every line of Phase 1 code must carry forward to Phase 4. No throwaway work.
3. Security is architecture, not a feature. Build it in from day one.
4. The AI agent is the first impression. Make it exceptional.
5. Content is your moat. Publish weekly. Domain expertise can't be replicated.
6. Unified brand, independent applications. One login, one design system, separate codebases.
7. Build for the demo. Every feature should be investor-presentable.
8. Start as a tool, become a platform, evolve into a marketplace. In that order.
9. Your partner is your first consultant. Train, empower, let him deliver while you build.
10. Use AI to build at 10x speed, but add human judgment at every decision point.
11. Measure everything. Data tells the fundraising story.
12. This is a lifelong pursuit, not a sprint. Make decisions you'll be proud of in 10 years.

---

## Critical Anti-Patterns (Don't Do This)

- **Don't** build the marketplace before the marketing site
- **Don't** over-engineer the AI agent (start with well-crafted system prompt + Claude API + basic tool calling)
- **Don't** use a work computer for any NextGen development
- **Don't** skip content marketing — every post compounds via SEO
- **Don't** build custom auth — use Supabase Auth or Clerk
- **Don't** launch without professional email
- **Don't** neglect mobile responsiveness
- **Don't** build everything before shipping anything — live + imperfect beats perfect + invisible
- **Don't** commingle personal and business finances
- **Don't** ignore your existing 10-year industry network
