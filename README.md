# CreatorKit

## Local setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and set the real site URL.
3. Run the development server: `npm run dev` (http://localhost:3000)

## Build check
Run `npm run build` before deploying.

## Deployment
Push the branch to GitHub and deploy it through Vercel. Set `NEXT_PUBLIC_SITE_URL` to the canonical production URL.

## Advertising
`components/AdSlot.tsx` renders nothing until `NEXT_PUBLIC_ADS_ENABLED=true`. Keep ad slots disabled until the AdSense account and site are approved and real ad-unit configuration is available. Empty ad containers are intentionally not displayed.

## Analytics and privacy
Optional Google Analytics 4 support is available through `NEXT_PUBLIC_GA_ID`. Leave it blank until a real measurement ID is available. When configured, the analytics script loads only after a visitor allows optional analytics in the privacy notice. Visitors can reopen Privacy settings from the bottom-left corner.

The on-site analytics choice is not a certified consent-management platform and does not control Google AdSense cookies. If serving visitors in regions that require a certified CMP for advertising, configure an approved CMP and regional consent settings before enabling ads.

## Social profiles
Add only official, verified profile URLs in `lib/site-config.ts`. Empty values are intentionally hidden from the footer.
