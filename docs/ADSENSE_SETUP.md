# AdSense launch checklist

CreatorKit keeps the AdSense loader disabled by default. Do not enable advertising
until the AdSense account is approved and the required consent setup is complete.

## Website configuration

- `public/ads.txt` contains the seller declaration matching the publisher ID
  currently present in the AdSense client script. Confirm that this is the publisher
  ID shown in the site's own AdSense account before launch.
- Set `NEXT_PUBLIC_ADSENSE_ENABLED=true` in the Vercel Production environment
  only after the account and consent setup have been checked.
- Ad placements remain disabled unless `NEXT_PUBLIC_ADS_ENABLED=true`
  is separately set. Keep placements away from tool controls, navigation and download
  buttons, and label every placement clearly as an advertisement.

## Required AdSense account work

1. Confirm the site is added to the correct AdSense account and has completed review.
2. In AdSense Privacy & messaging, configure a Google-certified CMP and the applicable
   regional message/consent settings. A custom analytics preference banner is not a
   certified CMP and is not a substitute.
3. Confirm the publisher ID in AdSense matches `ca-pub-1832129359112931`.
4. Verify `https://creatorkit-three.vercel.app/ads.txt` returns HTTP 200 and
   contains the expected seller declaration.
5. Only then enable the AdSense loader. Test the consent experience for the regions
   where the CMP is required before enabling ad placements.

## Content and review

- Keep tool-specific instructions, examples, limitations and FAQs accurate and useful.
- Do not add repetitive filler just to increase page length.
- Keep About, Contact, Privacy Policy, Terms and Disclaimer pages accessible.
- Recheck Search Console indexing and AdSense Policy Center after changes.

AdSense approval is decided by Google and cannot be guaranteed by a code change.
