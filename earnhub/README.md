# EarnHub Pakistan

A standalone Next.js application for a Pakistan-focused sponsored-campaign and rewards platform.

## Status

This repository contains an early public-facing preview only. It does not currently provide live accounts, task verification, wallet balances, withdrawals, advertiser billing, or payouts.

## Run locally

```bash
npm install
npm run dev
```

## Vercel

Create a separate Vercel project connected to this repository and set the Root Directory to `earnhub`. Framework: Next.js.

## Before enabling real rewards

- Obtain written advertiser agreements and funded campaign budgets.
- Review each ad provider's incentivized-traffic and rewarded-ad policies.
- Implement authenticated users, consent and age/eligibility controls as appropriate.
- Implement server-side task verification and an auditable wallet ledger.
- Complete payment-provider merchant onboarding and payout testing.
- Publish reviewed terms, privacy, refund, dispute and campaign policies.
- Add abuse prevention, rate limits, fraud review and security testing.
