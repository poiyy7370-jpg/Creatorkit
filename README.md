# CreatorKit

## Local setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL` to the canonical website URL.
4. Run the development server: `npm run dev` (http://localhost:3000)

## Quality checks
Run `npm run audit:site` to check that tool routes, SEO fields, legal pages,
robots.txt and sitemap generation stay aligned. Run `npm run build` before
merging or deploying. GitHub Actions runs both checks for pull requests.

## Deployment and custom domain
Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain in the Vercel environment
before deploying the domain migration. Rebuild after changing it so canonical
URLs, Open Graph URLs, JSON-LD and the XML sitemap use the same origin.
Then verify the apex and www DNS/redirect choice, HTTPS certificate, homepage
canonical, `/robots.txt`, `/sitemap.xml`, and the new domain property in
Google Search Console. Do not remove the old domain until redirects and
Search Console migration are confirmed.

## Advertising
Both `NEXT_PUBLIC_ADSENSE_ENABLED` (loader) and `NEXT_PUBLIC_ADS_ENABLED`
(ad placements) default to false. Enable advertising only after AdSense approval,
publisher ID verification and required Google-certified CMP / regional consent
configuration. The analytics preference panel is not an advertising CMP.

## Analytics and privacy
Optional Google Analytics 4 support uses `NEXT_PUBLIC_GA_ID`. Leave it blank
until a real Measurement ID is available. Analytics does not load unless a
visitor accepts optional analytics. Visitors can reopen Privacy settings from
the bottom-left control.

## Social profiles
Add only official, verified profile URLs in `lib/site-config.ts`. Empty values
are intentionally hidden from the footer.
