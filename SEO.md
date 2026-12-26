# SEO and share metadata

The site is published at **https://tuhin.is-a.dev**. Everything search engines and
social networks read is built from one place, `src/lib/site.ts`.

## One canonical host

`SITE_URL` is fixed to `https://tuhin.is-a.dev` and is not inferred from the host a
build runs on. Netlify's own `URL` variable reports `tuhinc.netlify.app` while that
is still the site's primary address, which is how canonicals, the sitemap, the
robots file and the share card ended up naming the netlify subdomain after the
custom domain went live. `NEXT_PUBLIC_SITE_URL` still overrides it if the site ever
moves again.

`netlify.toml` sends `https://tuhinc.netlify.app/*` and plain HTTP to
`https://tuhin.is-a.dev/*` with a 301, so the two hosts never compete as duplicate
content. Deploy previews are untouched: those rules match the exact host.

## What each page emits

| Signal | Where |
| --- | --- |
| Canonical URL | `alternates.canonical` in every page's metadata |
| Title and description | per page, written for that page |
| Open Graph + Twitter card | per page, image from `src/app/opengraph-image.tsx` (1200×630) and `src/app/blog/[slug]/opengraph-image.tsx` |
| Person, WebSite, ProfilePage JSON-LD | `src/components/structured-data.tsx`, rendered in `layout.tsx` and on `/` |
| SoftwareSourceCode + BreadcrumbList JSON-LD | case-study pages |
| BlogPosting + BreadcrumbList JSON-LD | article pages |
| CollectionPage + ItemList JSON-LD | `/work` and `/blog` |
| `sitemap.xml` | `src/app/sitemap.ts` (every page, case study and article) |
| `robots.txt` | `src/app/robots.ts`, points at the sitemap on the canonical host |
| Web app manifest, icons | `src/app/manifest.ts`, `src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/favicon.ico` |

## Security and caching headers

Set in `netlify.toml`: HSTS (two years, preload), `X-Content-Type-Options`,
`X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`; immutable caching for
`/_next/static/*`, a month for `/images/*`, a day for the resume PDF.

## Search Console and Bing: the part that needs your sign-in

Both services hand out a per-account token. Nothing in the repo can contain it in
advance, so this is the one step that is yours.

**Google Search Console, HTML file method**

1. `node scripts/seo/verification.mjs googleXXXXXXXX.html` — pass the exact file
   name Search Console offers for download (or paste the name here and it gets
   committed for you).
2. Commit and deploy. The file is served from the site root because `public/` is.
3. Open the file's URL to confirm it shows the single `google-site-verification:`
   line, then click **Verify** in Search Console.

**Meta tag instead of the file** — set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` to
the `content` value in the build environment and deploy. `layout.tsx` emits the
tag when it is present.

**Bing Webmaster Tools** — `node scripts/seo/verification.mjs --bing <key>` writes
`public/BingSiteAuth.xml`; `NEXT_PUBLIC_BING_SITE_VERIFICATION` does the same job
as a meta tag.

After verification: submit `https://tuhin.is-a.dev/sitemap.xml`, then use URL
Inspection on the home page and **Request indexing**.

## Off-site signals

Google decides "Tuhin Chakrabarty" → this site mostly from corroborating links.
The URL belongs in the GitHub profile website field, LinkedIn contact info, and
any other profile that mentions the name. Keep the spelling consistent.

## Checking the built HTML, not the source

```bash
npm run build && npm start
curl -s localhost:3000 | grep -E 'canonical|og:|twitter:|ld\+json'
curl -s localhost:3000/sitemap.xml | head -20
curl -s localhost:3000/robots.txt
```
