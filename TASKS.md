# Tasks — NextGen Mission Critical

> Last updated: 2026-02-20

## Active

### Pre-Build: Business Foundation
- [ ] Form LLC and obtain EIN
- [ ] Open dedicated business bank account
- [ ] Separate all NextGen expenses from personal finances
- [ ] Dedicate a personal laptop for NextGen development

### Domain & Email
- [ ] Point `nextgenmissioncritical.com` to Vercel
- [ ] Set up 301 redirects from other owned domains to `.com`
- [ ] Configure Google Workspace or Microsoft 365
- [ ] Create professional emails: `team@`, `hello@`, `support@`
- [ ] Verify SSL auto-provisioning via Vercel

### Content Marketing (Phase 1 goal: 5-10 posts — 10 of 10 done)
- [x] Blog #1: "Why Every Sub-5MW Project Needs an Owner's Rep" (published 2/20)
- [x] Blog #2: "Power Is the New Real Estate" (published 2/20)
- [x] Blog #3: "The Inference Shift" (published 2/20)
- [x] Blog #4: "Modular, Prefab, or Stick-Built?" (published 2/20)
- [x] Blog #5: "Beyond Air Cooling" (published 2/20)
- [x] Blog #6: "Winning Community Support" (published 2/20)
- [x] Blog #7: "Controlling Costs in the $11.3M-per-MW Era" (published 2/20)
- [x] Blog #8: "The Commissioning Playbook" (published 2/20)
- [x] Blog #9: "Sustainable by Design" (published 2/20)
- [x] Blog #10: "From Zero to Operational" (published 2/20)
- [x] Blog engine upgraded: structured sections, featured post, date/read time
- [ ] Set weekly publishing cadence

### AI Lead Generation
- [x] Embed ElevenLabs Conversational AI widget on marketing site
- [x] Build knowledge base for AI agent (competitive brief, services, FAQs)
- [x] Implement lead qualification flow
- [x] Set up routing logic (Cal.com scheduling link, resources, follow-up)
- [x] Add guardrails (no pricing, no legal advice, no competitor attacks)
- [x] Configure escalation rules
- [x] Log conversations to Supabase (contact info, transcript, score) — `/api/ai-lead` ready; wire ElevenLabs webhook if supported

### Environment / Config
- [ ] Set `NEXT_PUBLIC_CALENDLY_URL` in Vercel with actual scheduling link

## Completed

- [x] Monorepo scaffold (Turborepo)
- [x] Vercel deployment pipeline
- [x] Design system foundation (Tailwind brand config)
- [x] Core UI components (Button, Card, Input, Dialog, Navigation)
- [x] Git workflow documented
- [x] Homepage
- [x] Services pages (Site Selection, Design Oversight, Budget & Schedule, Construction, Commissioning)
- [x] About / Team page
- [x] Resources / Insights page
- [x] Contact page (Supabase + scheduling link)
- [x] Mobile responsiveness
- [x] Lead capture (forms + Supabase leads table)
- [x] Analytics active (Vercel Analytics)
- [x] Supabase project created and migrated

## Someday / Phase 2+

- [ ] Port DC Planning Suite to Next.js/React
- [ ] DC Competitive Landscape Explorer (React rebuild)
- [ ] Edge AI Content Hub (dynamic + AI insights)
- [ ] Cost-Per-MW Calculator
- [ ] Modular vs. Traditional Decision Framework
- [ ] Text-based chat widget
- [ ] Tool-calling AI agent
- [ ] Database schema expansion (users, orgs, projects, partners)
- [ ] Authentication setup (Supabase Auth)
- [ ] Client portal (Phase 3)
- [ ] Partner portal (Phase 4)
