# Romania SME Digital Toolkit

Practical, simple digital tools for Romanian small and medium enterprises (SMEs) that lag in digitization.

## The Opportunity

- Romania has the **lowest AI adoption in the EU** (~5.2% of enterprises vs EU ~20%).
- Only ~44% of SMEs have basic digital intensity (EU ~71%).
- Many still use Excel, WhatsApp, paper for invoicing, inventory, clients.
- Demand is high for affordable, simple, Romanian-language tools. Supply of practical, non-overcomplicated solutions is low.

**Geographical focus**: Nationwide, starting with Bucharest-Ilfov, Cluj, Timisoara, Iasi — but especially underserved smaller cities and rural-adjacent SMEs.

## What This Solves

A modular starter kit for:
- Invoicing (facturi)
- Basic inventory / stock
- Client management (CRM light)
- Simple AI assistant for business questions (in Romanian)

Keep it stupid simple. No bloat.

## Profit Model

- Freemium SaaS: free for 1 user / limited invoices, paid tiers from 99-299 RON/month.
- Target 500-2000 paying SMEs in year 1 → 50k-600k RON ARR potential.
- Low CAC via local Facebook groups, Chambers of Commerce, accountants.
- High retention once integrated into daily ops.

## Quick Start (Local)

```bash
docker compose up --build
```

Then open http://localhost:3000

## Architecture (KISS + Clean)

```
/
├── app/                 # Next.js App Router
├── components/
├── lib/                 # business logic, db helpers
├── prisma/              # simple schema (or use Supabase/Postgres)
├── public/
├── Dockerfile
├── docker-compose.yml
└── README.md
```

Enterprise-grade but minimal: auth, multi-tenant ready, audit logs optional.

## Action Plan to Start & Profit

1. **Week 1**: Validate with 10 local SME owners (cafes, shops, services). Show mockups. Get feedback.
2. **Week 2-3**: Deploy MVP on Vercel + Supabase (free tiers). Romanian UI.
3. **Month 1**: Soft launch via Facebook groups "Antreprenori Romania", LinkedIn, accountants.
4. **Month 2**: Add payment (Stripe or local), basic inventory module.
5. **Month 3+**: Partner with accountants / ANPC / chambers. Content marketing on "cum sa faci facturi rapid".
6. **Scale**: White-label for larger firms or integrate with e-Factura ANAF.

## Deploy

- **Vercel** (easiest): connect GitHub repo.
- **Docker** on any VPS (Hetzner ~5EUR/month).
- Env vars: DATABASE_URL, NEXTAUTH_SECRET, etc.

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Prisma + PostgreSQL
- Tailwind CSS
- Optional: OpenAI / local LLM for assistant

Built to be reusable, forkable, and actually useful. No robot over-engineering.
