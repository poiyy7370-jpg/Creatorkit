# CreatorKit PWA implementation

This branch adds the first installable Progressive Web App layer without changing the production branch.

## Included
- Next.js App Router web app manifest at `/manifest.webmanifest`.
- Existing `app/icon.png` reused as the application icon.
- Service worker at `/sw.js` with an offline fallback route.
- Client-side service-worker registration and install prompt support.
- iOS Safari guidance for Add to Home Screen.
- Offline page at `/offline`.

## Caching and privacy
- Navigation requests are network-first and fall back to the offline page only when the network is unavailable.
- Same-origin static assets are cached for repeat visits.
- API requests, cross-origin requests, and Next.js data requests are not cached.
- The service worker does not cache user-generated content or form submissions.

## Local verification
1. Run `npm ci`.
2. Run `npm run build`.
3. Run `npm start` and open the site over localhost or HTTPS.
4. In Chrome DevTools > Application, verify the manifest and service worker.
5. Test install prompt on a supported Android browser.
6. Load a page, disconnect the network, and verify the offline fallback.
7. Confirm the site still works normally when the service worker is unavailable.

## Release
Do not merge this branch into `main` or deploy it to production during the active AdSense review. Review the preview and complete the release only after approval.
