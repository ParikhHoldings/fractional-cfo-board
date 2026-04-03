# Fractional CFO Board

A dedicated job board for startups and SMBs seeking fractional CFO services.

**GitHub:** https://github.com/ParikhHoldings/fractional-cfo-board

---

## Stack

- **Framework:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Auth:** Clerk
- **Database:** PostgreSQL (Railway)
- **Payments:** Stripe
- **Email:** Resend

## Setup

```bash
git clone https://github.com/ParikhHoldings/fractional-cfo-board.git
cd fractional-cfo-board && git checkout staging
npm install
cp .env.local.example .env.local  # Fill in your keys
npm run dev
```

## Required API Keys

| Key | Source |
|-----|--------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | dashboard.clerk.com |
| `CLERK_SECRET_KEY` | dashboard.clerk.com |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | dashboard.stripe.com |
| `STRIPE_SECRET_KEY` | dashboard.stripe.com |
| `DATABASE_URL` | railway.app → PostgreSQL → Connect |
| `RESEND_API_KEY` | resend.com |

See `PHASE1-COMPLETE.md` for full status and `DEPLOYMENT.md` for deploy guide.
